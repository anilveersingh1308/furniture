from fastapi import FastAPI, APIRouter, HTTPException, Depends, Query
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import asyncio
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta
import resend
import bcrypt
import jwt
import dns.resolver

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Configure DNS to use Google's public DNS servers for MongoDB Atlas SRV resolution
dns.resolver.default_resolver = dns.resolver.Resolver(configure=False)
dns.resolver.default_resolver.nameservers = ['8.8.8.8', '8.8.4.4']

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url, serverSelectionTimeoutMS=10000, connectTimeoutMS=10000)
db = client[os.environ['DB_NAME']]

# Resend configuration
RESEND_API_KEY = os.environ.get('RESEND_API_KEY', '')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
if RESEND_API_KEY:
    resend.api_key = RESEND_API_KEY

# JWT Configuration
JWT_SECRET = os.environ.get('JWT_SECRET', 'your-secret-key-change-in-production')
JWT_ALGORITHM = "HS256"
JWT_EXPIRATION_HOURS = 24

# Create the main app without a prefix
app = FastAPI(title="ShopEmore Furniture API", version="2.0.0")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Security
security = HTTPBearer(auto_error=False)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# ==================== AUTH HELPERS ====================

def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

def verify_password(password: str, hashed: str) -> bool:
    return bcrypt.checkpw(password.encode('utf-8'), hashed.encode('utf-8'))

def create_token(user_id: str, email: str) -> str:
    payload = {
        "user_id": user_id,
        "email": email,
        "exp": datetime.utcnow() + timedelta(hours=JWT_EXPIRATION_HOURS)
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)

def decode_token(token: str) -> Optional[dict]:
    try:
        return jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
    except jwt.ExpiredSignatureError:
        return None
    except jwt.InvalidTokenError:
        return None

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    if not credentials:
        return None
    payload = decode_token(credentials.credentials)
    if not payload:
        return None
    user = await db.users.find_one({"id": payload["user_id"]}, {"_id": 0, "password": 0})
    return user

# ==================== MODELS ====================

class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    password: str
    first_name: str
    last_name: str
    phone: Optional[str] = ""
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    first_name: str
    last_name: str
    phone: Optional[str] = ""

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserUpdate(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    phone: Optional[str] = None

class Address(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    type: str = "shipping"  # shipping or billing
    first_name: str
    last_name: str
    address_line1: str
    address_line2: Optional[str] = ""
    city: str
    state: str
    zip_code: str
    country: str = "United States"
    phone: str
    is_default: bool = False

class AddressCreate(BaseModel):
    type: str = "shipping"
    first_name: str
    last_name: str
    address_line1: str
    address_line2: Optional[str] = ""
    city: str
    state: str
    zip_code: str
    country: str = "United States"
    phone: str
    is_default: bool = False

class Product(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    category: str
    collection: Optional[str] = "All"
    price: float
    original_price: Optional[float] = None
    compare_price: Optional[float] = None  # Support both schemas
    rating: Optional[float] = None
    average_rating: Optional[float] = None  # Support both schemas
    review_count: int = 0
    discount: Optional[int] = None
    image: Optional[str] = None
    images: List[str] = []
    description: Optional[str] = ""
    features: List[str] = []
    dimensions: Optional[str] = ""
    material: Optional[str] = ""
    color: Optional[str] = ""
    stock: int = 100
    sale_end_date: Optional[str] = None
    
    # Computed properties for frontend compatibility
    @property
    def computed_original_price(self) -> float:
        return self.original_price or self.compare_price or self.price
    
    @property  
    def computed_rating(self) -> float:
        return self.rating or self.average_rating or 4.5
    
    @property
    def computed_image(self) -> str:
        if self.image:
            return self.image
        if self.images and len(self.images) > 0:
            return self.images[0]
        return "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop"
    
    @property
    def computed_discount(self) -> int:
        if self.discount is not None:
            return self.discount
        orig = self.computed_original_price
        if orig and orig > self.price:
            return int(((orig - self.price) / orig) * 100)
        return 0

class Review(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    product_id: str
    user_id: str
    user_name: str
    rating: int
    title: str
    comment: str
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    verified_purchase: bool = False

class ReviewCreate(BaseModel):
    product_id: str
    rating: int
    title: str
    comment: str

class Order(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    order_number: str = Field(default_factory=lambda: f"ORD-{datetime.now().strftime('%Y%m%d')}-{str(uuid.uuid4())[:8].upper()}")
    user_id: Optional[str] = None
    session_id: str
    items: List[dict]
    subtotal: float
    discount_amount: float = 0
    shipping_cost: float = 0
    tax: float = 0
    total: float
    status: str = "pending"  # pending, confirmed, processing, shipped, delivered, cancelled
    shipping_address: dict
    billing_address: Optional[dict] = None
    payment_method: str = "card"
    payment_status: str = "pending"  # pending, paid, failed, refunded
    coupon_code: Optional[str] = None
    notes: Optional[str] = ""
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    updated_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class OrderCreate(BaseModel):
    session_id: str
    shipping_address: dict
    billing_address: Optional[dict] = None
    payment_method: str = "card"
    coupon_code: Optional[str] = None
    notes: Optional[str] = ""

class Coupon(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    code: str
    discount_type: str = "percentage"  # percentage or fixed
    discount_value: float
    min_order_amount: float = 0
    max_uses: int = 100
    uses_count: int = 0
    valid_from: str
    valid_until: str
    is_active: bool = True

class CartItem(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    product_id: str
    quantity: int = 1
    session_id: str

class CartItemCreate(BaseModel):
    product_id: str
    quantity: int = 1
    session_id: str

class WishlistItem(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    product_id: str
    session_id: str

class WishlistItemCreate(BaseModel):
    product_id: str
    session_id: str

class NewsletterSubscriber(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    subscribed_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class NewsletterSubscribeRequest(BaseModel):
    email: EmailStr

class FlashSaleConfig(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = "flash_sale_config"
    end_date: str
    discount_percent: int = 25

class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    subject: str
    message: str
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class ContactMessageCreate(BaseModel):
    name: str
    email: EmailStr
    subject: str
    message: str

# ==================== SEED DATA ====================

SEED_PRODUCTS = [
    {
        "id": "prod_1",
        "name": "Wooden Sofa Chair",
        "category": "Chair",
        "collection": "Living Room",
        "price": 80.00,
        "original_price": 160.00,
        "rating": 4.9,
        "review_count": 124,
        "discount": 50,
        "image": "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop",
        "images": [
            "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800&h=800&fit=crop",
            "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=800&fit=crop",
            "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&h=800&fit=crop"
        ],
        "description": "Elevate your living space with this stunning modern wooden sofa chair featuring premium cushioning and elegant design. Crafted from sustainably sourced oak wood with hand-finished details.",
        "features": ["Premium oak wood frame", "High-density foam cushioning", "Removable washable covers", "Anti-slip rubber feet", "Easy assembly required"],
        "dimensions": "32\"W x 30\"D x 34\"H",
        "material": "Oak Wood, Linen Fabric",
        "color": "Natural Oak / Beige",
        "stock": 45,
        "sale_end_date": None
    },
    {
        "id": "prod_2",
        "name": "Circular Sofa Chair",
        "category": "Chair",
        "collection": "Living Room",
        "price": 108.00,
        "original_price": 120.00,
        "rating": 5.0,
        "review_count": 89,
        "discount": 10,
        "image": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop",
        "images": [
            "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=800&fit=crop",
            "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&h=800&fit=crop"
        ],
        "description": "Elegant circular sofa chair that adds a touch of sophistication to any modern living room. Features 360-degree swivel base and plush velvet upholstery.",
        "features": ["360° swivel base", "Velvet upholstery", "Memory foam seat", "Stainless steel base", "Weight capacity: 300 lbs"],
        "dimensions": "36\"W x 36\"D x 32\"H",
        "material": "Velvet, Steel",
        "color": "Forest Green",
        "stock": 32,
        "sale_end_date": None
    },
    {
        "id": "prod_3",
        "name": "Wooden Nightstand",
        "category": "Nightstand",
        "collection": "Bedroom",
        "price": 54.00,
        "original_price": 60.00,
        "rating": 4.8,
        "review_count": 156,
        "discount": 10,
        "image": "https://images.unsplash.com/photo-1532372576444-dda954194ad0?w=400&h=400&fit=crop",
        "images": [
            "https://images.unsplash.com/photo-1532372576444-dda954194ad0?w=800&h=800&fit=crop"
        ],
        "description": "Classic wooden nightstand with two spacious drawers for all your bedside essentials. Made from solid pine wood with a natural finish.",
        "features": ["Two soft-close drawers", "Solid pine construction", "Natural wood grain finish", "Cable management hole", "Anti-tip hardware included"],
        "dimensions": "20\"W x 16\"D x 24\"H",
        "material": "Pine Wood",
        "color": "Natural Pine",
        "stock": 78,
        "sale_end_date": None
    },
    {
        "id": "prod_4",
        "name": "Bean Bag Chair",
        "category": "Chair",
        "collection": "Living Room",
        "price": 72.00,
        "original_price": 90.00,
        "rating": 4.7,
        "review_count": 203,
        "discount": 20,
        "image": "https://images.unsplash.com/photo-1519947486511-46149fa0a254?w=400&h=400&fit=crop",
        "images": [
            "https://images.unsplash.com/photo-1519947486511-46149fa0a254?w=800&h=800&fit=crop"
        ],
        "description": "Ultra-comfortable bean bag chair perfect for lounging. Features premium faux leather cover and high-resilience foam filling.",
        "features": ["Premium faux leather", "High-resilience foam filling", "Double-stitched seams", "Removable cover", "Indoor use only"],
        "dimensions": "40\"W x 40\"D x 35\"H",
        "material": "Faux Leather, Foam",
        "color": "Charcoal Gray",
        "stock": 56,
        "sale_end_date": None
    },
    {
        "id": "prod_5",
        "name": "Recliner Chair Wood",
        "category": "Chair",
        "collection": "Living Room",
        "price": 105.00,
        "original_price": 150.00,
        "rating": 5.0,
        "review_count": 67,
        "discount": 30,
        "image": "https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop",
        "images": [
            "https://images.unsplash.com/photo-1549497538-303791108f95?w=800&h=800&fit=crop"
        ],
        "description": "Premium wooden recliner with soft leather upholstery. Features multiple reclining positions and built-in lumbar support.",
        "features": ["3-position reclining", "Genuine leather upholstery", "Built-in lumbar support", "Solid walnut frame", "Weight capacity: 350 lbs"],
        "dimensions": "34\"W x 38\"D x 42\"H",
        "material": "Walnut Wood, Leather",
        "color": "Dark Walnut / Brown",
        "stock": 23,
        "sale_end_date": None
    },
    {
        "id": "prod_6",
        "name": "Recliner Chair Steel",
        "category": "Chair",
        "collection": "Living Room",
        "price": 80.00,
        "original_price": 100.00,
        "rating": 4.9,
        "review_count": 145,
        "discount": 20,
        "image": "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&h=400&fit=crop",
        "images": [
            "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&h=800&fit=crop"
        ],
        "description": "Modern steel frame recliner with adjustable positions. Sleek industrial design meets ultimate comfort.",
        "features": ["Powder-coated steel frame", "Breathable mesh back", "Adjustable headrest", "Footrest extension", "Easy-clean surface"],
        "dimensions": "30\"W x 36\"D x 40\"H",
        "material": "Steel, Mesh Fabric",
        "color": "Matte Black",
        "stock": 89,
        "sale_end_date": None
    },
    {
        "id": "prod_7",
        "name": "Modern Pendant Light",
        "category": "Lighting",
        "collection": "Lighting",
        "price": 65.00,
        "original_price": 85.00,
        "rating": 4.6,
        "review_count": 78,
        "discount": 24,
        "image": "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=400&h=400&fit=crop",
        "images": [
            "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=800&h=800&fit=crop"
        ],
        "description": "Elegant copper pendant light perfect for dining areas and kitchen islands. Creates warm ambient lighting.",
        "features": ["Genuine copper shade", "Adjustable cord length", "Compatible with LED bulbs", "UL listed", "Dimmer compatible"],
        "dimensions": "12\" diameter x 10\"H",
        "material": "Copper, Brass",
        "color": "Antique Copper",
        "stock": 112,
        "sale_end_date": None
    },
    {
        "id": "prod_8",
        "name": "Sectional Sofa",
        "category": "Sofa",
        "collection": "Living Room",
        "price": 450.00,
        "original_price": 600.00,
        "rating": 4.9,
        "review_count": 234,
        "discount": 25,
        "image": "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&h=400&fit=crop",
        "images": [
            "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&h=800&fit=crop"
        ],
        "description": "L-shaped sectional sofa perfect for large living spaces. Features reversible chaise and premium upholstery.",
        "features": ["Reversible chaise lounge", "Stain-resistant fabric", "Solid wood legs", "Removable cushion covers", "Seats 5-6 people"],
        "dimensions": "108\"W x 84\"D x 34\"H",
        "material": "Polyester Blend, Wood",
        "color": "Cloud Gray",
        "stock": 15,
        "sale_end_date": None
    },
    {
        "id": "prod_9",
        "name": "Queen Platform Bed",
        "category": "Bed",
        "collection": "Bedroom",
        "price": 320.00,
        "original_price": 400.00,
        "rating": 4.8,
        "review_count": 312,
        "discount": 20,
        "image": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=400&fit=crop",
        "images": [
            "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&h=800&fit=crop"
        ],
        "description": "Modern queen platform bed with upholstered headboard. No box spring required. Features under-bed storage space.",
        "features": ["No box spring needed", "Under-bed storage space", "Upholstered headboard", "Noise-free design", "Easy 30-min assembly"],
        "dimensions": "64\"W x 86\"D x 45\"H",
        "material": "Engineered Wood, Linen",
        "color": "Light Gray",
        "stock": 28,
        "sale_end_date": None
    },
    {
        "id": "prod_10",
        "name": "Dining Table Set",
        "category": "Table",
        "collection": "Dining Room",
        "price": 380.00,
        "original_price": 500.00,
        "rating": 4.7,
        "review_count": 89,
        "discount": 24,
        "image": "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=400&h=400&fit=crop",
        "images": [
            "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&h=800&fit=crop"
        ],
        "description": "Elegant 6-piece dining table set with solid wood construction. Includes table and 4 upholstered chairs.",
        "features": ["Solid rubberwood table", "4 upholstered chairs included", "Scratch-resistant finish", "Seats 4-6 people", "Easy wipe-clean surface"],
        "dimensions": "60\"W x 36\"D x 30\"H",
        "material": "Rubberwood, Fabric",
        "color": "Espresso Brown",
        "stock": 19,
        "sale_end_date": None
    },
    {
        "id": "prod_11",
        "name": "Office Desk Modern",
        "category": "Desk",
        "collection": "Home Office",
        "price": 175.00,
        "original_price": 220.00,
        "rating": 4.9,
        "review_count": 167,
        "discount": 20,
        "image": "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=400&h=400&fit=crop",
        "images": [
            "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800&h=800&fit=crop"
        ],
        "description": "Modern home office desk with built-in cable management. Features spacious work surface and minimalist design.",
        "features": ["Built-in cable management", "Large work surface", "Steel frame legs", "Adjustable feet", "Weight capacity: 200 lbs"],
        "dimensions": "55\"W x 24\"D x 30\"H",
        "material": "Engineered Wood, Steel",
        "color": "White / Oak",
        "stock": 67,
        "sale_end_date": None
    },
    {
        "id": "prod_12",
        "name": "Floor Lamp Modern",
        "category": "Lighting",
        "collection": "Lighting",
        "price": 89.00,
        "original_price": 120.00,
        "rating": 4.6,
        "review_count": 94,
        "discount": 26,
        "image": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop",
        "images": [
            "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&h=800&fit=crop"
        ],
        "description": "Contemporary floor lamp with adjustable arc design. Perfect for reading corners and living rooms.",
        "features": ["Adjustable arc design", "Marble base", "3-way dimmer switch", "LED compatible", "70\" max height"],
        "dimensions": "12\"W base x 70\"H",
        "material": "Metal, Marble",
        "color": "Brass / White Marble",
        "stock": 45,
        "sale_end_date": None
    },
    {
        "id": "prod_13",
        "name": "TV Stand Console",
        "category": "Storage",
        "collection": "Living Room",
        "price": 145.00,
        "original_price": 180.00,
        "rating": 4.8,
        "review_count": 211,
        "discount": 19,
        "image": "https://images.unsplash.com/photo-1588854337236-6889d631faa8?w=400&h=400&fit=crop",
        "images": [
            "https://images.unsplash.com/photo-1588854337236-6889d631faa8?w=800&h=800&fit=crop"
        ],
        "description": "Mid-century modern TV stand with ample storage. Fits TVs up to 65 inches with cable management system.",
        "features": ["Fits up to 65\" TV", "Two cabinet doors", "Open shelving", "Cable management holes", "Tapered wood legs"],
        "dimensions": "60\"W x 16\"D x 24\"H",
        "material": "Engineered Wood, Walnut Veneer",
        "color": "Walnut",
        "stock": 38,
        "sale_end_date": None
    },
    {
        "id": "prod_14",
        "name": "Bookshelf Tall",
        "category": "Storage",
        "collection": "Home Office",
        "price": 125.00,
        "original_price": 160.00,
        "rating": 4.7,
        "review_count": 143,
        "discount": 22,
        "image": "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=400&h=400&fit=crop",
        "images": [
            "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&h=800&fit=crop"
        ],
        "description": "Tall 5-tier bookshelf with industrial design. Perfect for books, plants, and decorative displays.",
        "features": ["5 spacious shelves", "Industrial pipe frame", "Wall anchor included", "Adjustable feet", "Easy assembly"],
        "dimensions": "32\"W x 12\"D x 72\"H",
        "material": "Engineered Wood, Metal",
        "color": "Rustic Brown / Black",
        "stock": 52,
        "sale_end_date": None
    },
    {
        "id": "prod_15",
        "name": "Coffee Table Glass",
        "category": "Table",
        "collection": "Living Room",
        "price": 95.00,
        "original_price": 130.00,
        "rating": 4.5,
        "review_count": 87,
        "discount": 27,
        "image": "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=400&h=400&fit=crop",
        "images": [
            "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&h=800&fit=crop"
        ],
        "description": "Modern glass coffee table with tempered glass top and geometric metal base. A statement piece for any living room.",
        "features": ["Tempered glass top", "Geometric metal base", "Lower storage shelf", "Easy to clean", "Scratch resistant"],
        "dimensions": "48\"W x 24\"D x 18\"H",
        "material": "Tempered Glass, Steel",
        "color": "Clear / Gold",
        "stock": 41,
        "sale_end_date": None
    },
    {
        "id": "prod_16",
        "name": "Accent Chair Velvet",
        "category": "Chair",
        "collection": "Accent Furniture",
        "price": 195.00,
        "original_price": 250.00,
        "rating": 4.9,
        "review_count": 178,
        "discount": 22,
        "image": "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
        "images": [
            "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=800&fit=crop"
        ],
        "description": "Luxurious velvet accent chair with tufted back. Adds elegance and comfort to any room.",
        "features": ["Tufted back design", "Velvet upholstery", "Gold metal legs", "Firm cushion support", "No assembly required"],
        "dimensions": "28\"W x 30\"D x 32\"H",
        "material": "Velvet, Steel",
        "color": "Navy Blue",
        "stock": 34,
        "sale_end_date": None
    }
]

SEED_COUPONS = [
    {
        "id": "coupon_1",
        "code": "WELCOME20",
        "discount_type": "percentage",
        "discount_value": 20,
        "min_order_amount": 50,
        "max_uses": 1000,
        "uses_count": 0,
        "valid_from": "2024-01-01T00:00:00Z",
        "valid_until": "2027-12-31T23:59:59Z",
        "is_active": True
    },
    {
        "id": "coupon_2",
        "code": "SAVE10",
        "discount_type": "percentage",
        "discount_value": 10,
        "min_order_amount": 100,
        "max_uses": 500,
        "uses_count": 0,
        "valid_from": "2024-01-01T00:00:00Z",
        "valid_until": "2027-12-31T23:59:59Z",
        "is_active": True
    },
    {
        "id": "coupon_3",
        "code": "FLAT50",
        "discount_type": "fixed",
        "discount_value": 50,
        "min_order_amount": 200,
        "max_uses": 200,
        "uses_count": 0,
        "valid_from": "2024-01-01T00:00:00Z",
        "valid_until": "2027-12-31T23:59:59Z",
        "is_active": True
    }
]

# ==================== ROUTES ====================

@api_router.get("/")
async def root():
    return {"message": "ShopEmore Furniture E-commerce API v2.0"}

# ==================== AUTH ROUTES ====================

@api_router.post("/auth/register")
async def register(user_data: UserCreate):
    # Check if email exists
    existing = await db.users.find_one({"email": user_data.email})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create user
    user = User(
        email=user_data.email,
        password=hash_password(user_data.password),
        first_name=user_data.first_name,
        last_name=user_data.last_name,
        phone=user_data.phone or ""
    )
    await db.users.insert_one(user.model_dump())
    
    # Generate token
    token = create_token(user.id, user.email)
    
    return {
        "message": "Registration successful",
        "token": token,
        "user": {
            "id": user.id,
            "email": user.email,
            "first_name": user.first_name,
            "last_name": user.last_name
        }
    }

@api_router.post("/auth/login")
async def login(credentials: UserLogin):
    user = await db.users.find_one({"email": credentials.email})
    if not user or not verify_password(credentials.password, user["password"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    token = create_token(user["id"], user["email"])
    
    return {
        "message": "Login successful",
        "token": token,
        "user": {
            "id": user["id"],
            "email": user["email"],
            "first_name": user["first_name"],
            "last_name": user["last_name"]
        }
    }

@api_router.get("/auth/me")
async def get_me(current_user: dict = Depends(get_current_user)):
    if not current_user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    return current_user

@api_router.put("/auth/profile")
async def update_profile(updates: UserUpdate, current_user: dict = Depends(get_current_user)):
    if not current_user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    update_data = {k: v for k, v in updates.model_dump().items() if v is not None}
    if update_data:
        await db.users.update_one({"id": current_user["id"]}, {"$set": update_data})
    
    updated_user = await db.users.find_one({"id": current_user["id"]}, {"_id": 0, "password": 0})
    return updated_user

# ==================== ADDRESS ROUTES ====================

@api_router.get("/addresses")
async def get_addresses(current_user: dict = Depends(get_current_user)):
    if not current_user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    addresses = await db.addresses.find({"user_id": current_user["id"]}, {"_id": 0}).to_list(20)
    return addresses

@api_router.post("/addresses")
async def add_address(address_data: AddressCreate, current_user: dict = Depends(get_current_user)):
    if not current_user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    # If this is the first address or marked as default, update other addresses
    if address_data.is_default:
        await db.addresses.update_many(
            {"user_id": current_user["id"], "type": address_data.type},
            {"$set": {"is_default": False}}
        )
    
    address = Address(user_id=current_user["id"], **address_data.model_dump())
    await db.addresses.insert_one(address.model_dump())
    return address

@api_router.delete("/addresses/{address_id}")
async def delete_address(address_id: str, current_user: dict = Depends(get_current_user)):
    if not current_user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    result = await db.addresses.delete_one({"id": address_id, "user_id": current_user["id"]})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Address not found")
    return {"message": "Address deleted"}

# Helper function to normalize product data for frontend
def normalize_product(product: dict) -> dict:
    """Normalize product data to ensure consistent schema for frontend"""
    normalized = dict(product)
    
    # Handle original_price / compare_price
    if 'original_price' not in normalized or normalized.get('original_price') is None:
        normalized['original_price'] = normalized.get('compare_price') or normalized.get('price', 0)
    
    # Handle rating / average_rating
    if 'rating' not in normalized or normalized.get('rating') is None:
        normalized['rating'] = normalized.get('average_rating') or 4.5
    
    # Handle image / images
    if 'image' not in normalized or normalized.get('image') is None:
        images = normalized.get('images', [])
        if images and len(images) > 0:
            normalized['image'] = images[0]
        else:
            normalized['image'] = "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop"
    
    # Handle discount
    if 'discount' not in normalized or normalized.get('discount') is None:
        orig = normalized.get('original_price', 0)
        price = normalized.get('price', 0)
        if orig and orig > price and price > 0:
            normalized['discount'] = int(((orig - price) / orig) * 100)
        else:
            normalized['discount'] = 0
    
    # Ensure images array exists
    if 'images' not in normalized or not normalized['images']:
        normalized['images'] = [normalized['image']]
    
    # Set defaults for other fields
    normalized.setdefault('collection', 'All')
    normalized.setdefault('review_count', 0)
    normalized.setdefault('description', '')
    normalized.setdefault('features', [])
    normalized.setdefault('stock', 100)
    
    return normalized

# ==================== PRODUCTS ROUTES ====================

@api_router.get("/products")
async def get_products(
    category: Optional[str] = None,
    collection: Optional[str] = None,
    min_price: Optional[float] = None,
    max_price: Optional[float] = None,
    rating: Optional[float] = None,
    in_stock: Optional[bool] = None,
    sort: Optional[str] = None,
    search: Optional[str] = None,
    limit: int = Query(default=50, le=100),
    skip: int = 0
):
    query = {}
    # Case-insensitive category filter
    if category and category != "All Products":
        query["category"] = {"$regex": f"^{category}$", "$options": "i"}
    # Case-insensitive collection filter
    if collection and collection != "All":
        query["collection"] = {"$regex": f"^{collection}$", "$options": "i"}
    if min_price is not None and min_price > 0:
        query["price"] = {"$gte": min_price}
    if max_price is not None and max_price < 1000:
        query.setdefault("price", {})["$lte"] = max_price
    # Rating filter
    if rating is not None and rating > 0:
        query["$or"] = [
            {"rating": {"$gte": rating}},
            {"average_rating": {"$gte": rating}}
        ]
    # In stock filter
    if in_stock:
        query["$and"] = query.get("$and", []) + [
            {"$or": [
                {"stock": {"$gt": 0}},
                {"in_stock": True},
                {"stock": {"$exists": False}}  # Assume in stock if field doesn't exist
            ]}
        ]
    # Search across multiple fields
    if search:
        search_escaped = search.replace('(', '\\(').replace(')', '\\)').replace('[', '\\[').replace(']', '\\]')
        search_query = [
            {"name": {"$regex": search_escaped, "$options": "i"}},
            {"description": {"$regex": search_escaped, "$options": "i"}},
            {"category": {"$regex": search_escaped, "$options": "i"}},
            {"collection": {"$regex": search_escaped, "$options": "i"}}
        ]
        if "$or" in query:
            # Combine with existing $or using $and
            query["$and"] = query.get("$and", []) + [{"$or": search_query}]
            del query["$or"]
        else:
            query["$or"] = search_query
    
    # Sorting
    sort_field = [("created_at", -1)]
    if sort == "price_asc":
        sort_field = [("price", 1)]
    elif sort == "price_desc":
        sort_field = [("price", -1)]
    elif sort == "rating":
        sort_field = [("rating", -1), ("average_rating", -1)]
    elif sort == "newest":
        sort_field = [("created_at", -1)]
    
    products = await db.products.find(query, {"_id": 0}).sort(sort_field).skip(skip).limit(limit).to_list(limit)
    if not products:
        # Seed products if none exist
        for product in SEED_PRODUCTS:
            await db.products.insert_one(product)
        products = await db.products.find(query, {"_id": 0}).sort(sort_field).skip(skip).limit(limit).to_list(limit)
    
    # Normalize all products for consistent frontend schema
    return [normalize_product(p) for p in products]

@api_router.get("/products/search/suggestions")
async def get_search_suggestions(q: str = Query(default="", min_length=1)):
    """Get search suggestions for autocomplete"""
    if not q or len(q) < 1:
        return {"suggestions": []}
    
    search_escaped = q.replace('(', '\\(').replace(')', '\\)').replace('[', '\\[').replace(']', '\\]')
    
    # Search in product names and categories
    pipeline = [
        {"$match": {"name": {"$regex": search_escaped, "$options": "i"}}},
        {"$group": {"_id": "$name"}},
        {"$limit": 5}
    ]
    name_results = await db.products.aggregate(pipeline).to_list(5)
    
    # Get matching categories
    category_pipeline = [
        {"$match": {"category": {"$regex": search_escaped, "$options": "i"}}},
        {"$group": {"_id": "$category"}},
        {"$limit": 3}
    ]
    category_results = await db.products.aggregate(category_pipeline).to_list(3)
    
    suggestions = []
    for r in name_results:
        suggestions.append({"type": "product", "value": r["_id"]})
    for r in category_results:
        suggestions.append({"type": "category", "value": r["_id"]})
    
    return {"suggestions": suggestions}

@api_router.get("/products/categories")
async def get_categories():
    """Get all unique categories with product counts"""
    pipeline = [
        {"$group": {"_id": "$category", "count": {"$sum": 1}}},
        {"$sort": {"count": -1}}
    ]
    result = await db.products.aggregate(pipeline).to_list(20)
    return [{"name": r["_id"], "count": r["count"]} for r in result if r["_id"]]

@api_router.get("/products/featured")
async def get_featured_products():
    products = await db.products.find({}, {"_id": 0}).sort([("rating", -1), ("average_rating", -1)]).limit(8).to_list(8)
    return [normalize_product(p) for p in products]

@api_router.get("/products/collections")
async def get_collections():
    # Get unique collections with counts
    pipeline = [
        {"$group": {"_id": "$collection", "count": {"$sum": 1}}},
        {"$sort": {"count": -1}}
    ]
    result = await db.products.aggregate(pipeline).to_list(20)
    return [{"name": r["_id"], "count": r["count"]} for r in result if r["_id"]]

@api_router.get("/products/{product_id}")
async def get_product(product_id: str):
    product = await db.products.find_one({"id": product_id}, {"_id": 0})
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return normalize_product(product)

# ==================== REVIEWS ROUTES ====================

@api_router.get("/products/{product_id}/reviews")
async def get_product_reviews(product_id: str, limit: int = 10, skip: int = 0):
    reviews = await db.reviews.find(
        {"product_id": product_id}, {"_id": 0}
    ).sort([("created_at", -1)]).skip(skip).limit(limit).to_list(limit)
    
    # Get average rating
    pipeline = [
        {"$match": {"product_id": product_id}},
        {"$group": {"_id": None, "avg_rating": {"$avg": "$rating"}, "count": {"$sum": 1}}}
    ]
    stats = await db.reviews.aggregate(pipeline).to_list(1)
    
    # Get rating distribution
    rating_pipeline = [
        {"$match": {"product_id": product_id}},
        {"$group": {"_id": "$rating", "count": {"$sum": 1}}}
    ]
    rating_dist = await db.reviews.aggregate(rating_pipeline).to_list(5)
    rating_distribution = {i: 0 for i in range(1, 6)}
    for item in rating_dist:
        rating_distribution[item["_id"]] = item["count"]
    
    return {
        "reviews": reviews,
        "average_rating": round(stats[0]["avg_rating"], 1) if stats else 0,
        "total_count": stats[0]["count"] if stats else 0,
        "rating_distribution": rating_distribution
    }

@api_router.get("/products/{product_id}/can-review")
async def check_can_review(product_id: str, current_user: dict = Depends(get_current_user)):
    """Check if current user can write a review for this product"""
    if not current_user:
        return {
            "can_review": False,
            "reason": "not_logged_in",
            "message": "Please log in to write a review"
        }
    
    # Check if user already reviewed this product
    existing_review = await db.reviews.find_one({
        "product_id": product_id, 
        "user_id": current_user["id"]
    })
    if existing_review:
        return {
            "can_review": False,
            "reason": "already_reviewed",
            "message": "You have already reviewed this product"
        }
    
    # Check if user has purchased and received this product
    order = await db.orders.find_one({
        "user_id": current_user["id"],
        "items.product_id": product_id,
        "status": {"$in": ["delivered", "shipped", "processing", "confirmed"]}
    })
    
    if not order:
        return {
            "can_review": False,
            "reason": "not_purchased",
            "message": "You need to purchase this product to write a review"
        }
    
    return {
        "can_review": True,
        "reason": "eligible",
        "message": "You can write a review for this product",
        "verified_purchase": True
    }

@api_router.post("/products/{product_id}/reviews")
async def add_review(product_id: str, review_data: ReviewCreate, current_user: dict = Depends(get_current_user)):
    if not current_user:
        raise HTTPException(status_code=401, detail="Please login to write a review")
    
    # Check if product exists
    product = await db.products.find_one({"id": product_id})
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    # Check if user already reviewed
    existing = await db.reviews.find_one({"product_id": product_id, "user_id": current_user["id"]})
    if existing:
        raise HTTPException(status_code=400, detail="You have already reviewed this product")
    
    # Check if user purchased the product
    order = await db.orders.find_one({
        "user_id": current_user["id"],
        "items.product_id": product_id,
        "status": {"$in": ["delivered", "shipped"]}
    })
    
    review = Review(
        product_id=product_id,
        user_id=current_user["id"],
        user_name=f"{current_user['first_name']} {current_user['last_name'][0]}.",
        rating=review_data.rating,
        title=review_data.title,
        comment=review_data.comment,
        verified_purchase=order is not None
    )
    await db.reviews.insert_one(review.model_dump())
    
    # Update product review count
    await db.products.update_one(
        {"id": product_id},
        {"$inc": {"review_count": 1}}
    )
    
    return review

# ==================== CART ROUTES ====================

@api_router.post("/cart", response_model=CartItem)
async def add_to_cart(item: CartItemCreate):
    # Check if product exists
    product = await db.products.find_one({"id": item.product_id}, {"_id": 0})
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    # Check if item already in cart
    existing = await db.cart.find_one({
        "product_id": item.product_id,
        "session_id": item.session_id
    }, {"_id": 0})
    
    if existing:
        # Update quantity
        new_quantity = existing["quantity"] + item.quantity
        await db.cart.update_one(
            {"id": existing["id"]},
            {"$set": {"quantity": new_quantity}}
        )
        existing["quantity"] = new_quantity
        return CartItem(**existing)
    
    cart_item = CartItem(**item.model_dump())
    await db.cart.insert_one(cart_item.model_dump())
    return cart_item

@api_router.get("/cart/{session_id}")
async def get_cart(session_id: str):
    cart_items = await db.cart.find({"session_id": session_id}, {"_id": 0}).to_list(100)
    
    # Enrich with product details
    enriched_items = []
    for item in cart_items:
        product = await db.products.find_one({"id": item["product_id"]}, {"_id": 0})
        if product:
            enriched_items.append({
                **item,
                "product": product
            })
    
    subtotal = sum(i["product"]["price"] * i["quantity"] for i in enriched_items)
    return {
        "items": enriched_items,
        "subtotal": subtotal,
        "item_count": sum(i["quantity"] for i in enriched_items)
    }

@api_router.put("/cart/{item_id}")
async def update_cart_item(item_id: str, quantity: int):
    if quantity <= 0:
        await db.cart.delete_one({"id": item_id})
        return {"message": "Item removed from cart"}
    
    await db.cart.update_one({"id": item_id}, {"$set": {"quantity": quantity}})
    return {"message": "Cart updated"}

@api_router.delete("/cart/{item_id}")
async def remove_from_cart(item_id: str):
    result = await db.cart.delete_one({"id": item_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Cart item not found")
    return {"message": "Item removed from cart"}

@api_router.delete("/cart/clear/{session_id}")
async def clear_cart(session_id: str):
    await db.cart.delete_many({"session_id": session_id})
    return {"message": "Cart cleared"}

# ==================== COUPON ROUTES ====================

@api_router.post("/coupons/validate")
async def validate_coupon(code: str, subtotal: float):
    # Seed coupons if none exist
    existing_coupons = await db.coupons.find_one({})
    if not existing_coupons:
        for coupon in SEED_COUPONS:
            await db.coupons.insert_one(coupon)
    
    coupon = await db.coupons.find_one({"code": code.upper(), "is_active": True}, {"_id": 0})
    if not coupon:
        raise HTTPException(status_code=404, detail="Invalid coupon code")
    
    now = datetime.now(timezone.utc).isoformat()
    if coupon["valid_from"] > now or coupon["valid_until"] < now:
        raise HTTPException(status_code=400, detail="Coupon has expired")
    
    if coupon["uses_count"] >= coupon["max_uses"]:
        raise HTTPException(status_code=400, detail="Coupon usage limit reached")
    
    if subtotal < coupon["min_order_amount"]:
        raise HTTPException(status_code=400, detail=f"Minimum order amount is ${coupon['min_order_amount']}")
    
    # Calculate discount
    if coupon["discount_type"] == "percentage":
        discount = subtotal * (coupon["discount_value"] / 100)
    else:
        discount = coupon["discount_value"]
    
    return {
        "valid": True,
        "code": coupon["code"],
        "discount_type": coupon["discount_type"],
        "discount_value": coupon["discount_value"],
        "discount_amount": round(discount, 2)
    }

# ==================== ORDER ROUTES ====================

@api_router.post("/orders")
async def create_order(order_data: OrderCreate, current_user: dict = Depends(get_current_user)):
    # Get cart items
    cart = await get_cart(order_data.session_id)
    if not cart["items"]:
        raise HTTPException(status_code=400, detail="Cart is empty")
    
    subtotal = cart["subtotal"]
    discount_amount = 0
    
    # Apply coupon if provided
    if order_data.coupon_code:
        try:
            coupon_result = await validate_coupon(order_data.coupon_code, subtotal)
            discount_amount = coupon_result["discount_amount"]
            # Increment coupon usage
            await db.coupons.update_one(
                {"code": order_data.coupon_code.upper()},
                {"$inc": {"uses_count": 1}}
            )
        except HTTPException:
            pass  # Ignore invalid coupons
    
    # Calculate totals
    shipping_cost = 0 if subtotal >= 100 else 9.99
    tax = round((subtotal - discount_amount) * 0.08, 2)  # 8% tax
    total = round(subtotal - discount_amount + shipping_cost + tax, 2)
    
    order = Order(
        user_id=current_user["id"] if current_user else None,
        session_id=order_data.session_id,
        items=[{
            "product_id": item["product_id"],
            "product_name": item["product"]["name"],
            "product_image": item["product"]["image"],
            "price": item["product"]["price"],
            "quantity": item["quantity"]
        } for item in cart["items"]],
        subtotal=subtotal,
        discount_amount=discount_amount,
        shipping_cost=shipping_cost,
        tax=tax,
        total=total,
        shipping_address=order_data.shipping_address,
        billing_address=order_data.billing_address or order_data.shipping_address,
        payment_method=order_data.payment_method,
        coupon_code=order_data.coupon_code,
        notes=order_data.notes
    )
    
    await db.orders.insert_one(order.model_dump())
    
    # Clear cart after order
    await clear_cart(order_data.session_id)
    
    return {
        "message": "Order placed successfully",
        "order": order
    }

@api_router.get("/orders")
async def get_orders(current_user: dict = Depends(get_current_user)):
    if not current_user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    orders = await db.orders.find(
        {"user_id": current_user["id"]}, {"_id": 0}
    ).sort([("created_at", -1)]).to_list(50)
    return orders

@api_router.get("/orders/{order_id}")
async def get_order(order_id: str, current_user: dict = Depends(get_current_user)):
    query = {"id": order_id}
    if current_user:
        query["$or"] = [{"user_id": current_user["id"]}, {"id": order_id}]
    
    order = await db.orders.find_one(query, {"_id": 0})
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    return order

@api_router.get("/orders/track/{order_number}")
async def track_order(order_number: str):
    order = await db.orders.find_one({"order_number": order_number}, {"_id": 0})
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    return {
        "order_number": order["order_number"],
        "status": order["status"],
        "created_at": order["created_at"],
        "items": order["items"],
        "total": order["total"]
    }

# ==================== WISHLIST ROUTES ====================

@api_router.post("/wishlist", response_model=WishlistItem)
async def add_to_wishlist(item: WishlistItemCreate):
    # Check if product exists
    product = await db.products.find_one({"id": item.product_id}, {"_id": 0})
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    # Check if already in wishlist
    existing = await db.wishlist.find_one({
        "product_id": item.product_id,
        "session_id": item.session_id
    }, {"_id": 0})
    
    if existing:
        return WishlistItem(**existing)
    
    wishlist_item = WishlistItem(**item.model_dump())
    await db.wishlist.insert_one(wishlist_item.model_dump())
    return wishlist_item

@api_router.get("/wishlist/{session_id}")
async def get_wishlist(session_id: str):
    wishlist_items = await db.wishlist.find({"session_id": session_id}, {"_id": 0}).to_list(100)
    
    # Enrich with product details
    enriched_items = []
    for item in wishlist_items:
        product = await db.products.find_one({"id": item["product_id"]}, {"_id": 0})
        if product:
            enriched_items.append({
                **item,
                "product": product
            })
    
    return {"items": enriched_items}

@api_router.delete("/wishlist/{item_id}")
async def remove_from_wishlist(item_id: str):
    result = await db.wishlist.delete_one({"id": item_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Wishlist item not found")
    return {"message": "Item removed from wishlist"}

@api_router.delete("/wishlist/product/{product_id}/{session_id}")
async def remove_from_wishlist_by_product(product_id: str, session_id: str):
    result = await db.wishlist.delete_one({"product_id": product_id, "session_id": session_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Wishlist item not found")
    return {"message": "Item removed from wishlist"}

# ==================== CONTACT ROUTES ====================

@api_router.post("/contact")
async def submit_contact(message: ContactMessageCreate):
    contact = ContactMessage(**message.model_dump())
    await db.contact_messages.insert_one(contact.model_dump())
    
    # Send notification email if configured
    if RESEND_API_KEY:
        try:
            params = {
                "from": SENDER_EMAIL,
                "to": [SENDER_EMAIL],  # Send to admin
                "subject": f"New Contact Message: {message.subject}",
                "html": f"""
                <h2>New Contact Message</h2>
                <p><strong>From:</strong> {message.name} ({message.email})</p>
                <p><strong>Subject:</strong> {message.subject}</p>
                <p><strong>Message:</strong></p>
                <p>{message.message}</p>
                """
            }
            await asyncio.to_thread(resend.Emails.send, params)
        except Exception as e:
            logger.error(f"Failed to send contact notification: {str(e)}")
    
    return {"message": "Message sent successfully"}

# ==================== NEWSLETTER ROUTES ====================

@api_router.post("/newsletter/subscribe")
async def subscribe_newsletter(request: NewsletterSubscribeRequest):
    # Check if already subscribed
    existing = await db.newsletter.find_one({"email": request.email}, {"_id": 0})
    if existing:
        return {"message": "Already subscribed", "status": "exists"}
    
    subscriber = NewsletterSubscriber(email=request.email)
    await db.newsletter.insert_one(subscriber.model_dump())
    
    # Send welcome email via Resend
    if RESEND_API_KEY:
        try:
            html_content = f"""
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
                <div style="text-align: center; padding: 20px; background-color: #1a4d2e;">
                    <h1 style="color: #ffffff; margin: 0;">Welcome to ShopEmore!</h1>
                </div>
                <div style="padding: 30px; background-color: #f5f5f5;">
                    <h2 style="color: #2d2d2d;">Thank you for subscribing!</h2>
                    <p style="color: #666666; line-height: 1.6;">
                        You're now part of our exclusive community. As promised, here's your 
                        <strong style="color: #1a4d2e;">20% discount code</strong> for your first order:
                    </p>
                    <div style="text-align: center; padding: 20px; background-color: #ffffff; border-radius: 8px; margin: 20px 0;">
                        <span style="font-size: 24px; font-weight: bold; color: #f5a623; letter-spacing: 2px;">WELCOME20</span>
                    </div>
                    <p style="color: #666666; line-height: 1.6;">
                        Stay tuned for our latest collections, exclusive deals, and interior design tips!
                    </p>
                </div>
                <div style="text-align: center; padding: 20px; background-color: #2d2d2d; color: #ffffff;">
                    <p style="margin: 0; font-size: 12px;">&copy; 2024 ShopEmore. All Rights Reserved.</p>
                </div>
            </div>
            """
            
            params = {
                "from": SENDER_EMAIL,
                "to": [request.email],
                "subject": "Welcome to ShopEmore - Your 20% Discount Inside!",
                "html": html_content
            }
            
            email = await asyncio.to_thread(resend.Emails.send, params)
            logger.info(f"Welcome email sent to {request.email}, email_id: {email.get('id')}")
        except Exception as e:
            logger.error(f"Failed to send welcome email: {str(e)}")
    
    return {"message": "Successfully subscribed!", "status": "success"}

# ==================== FLASH SALE ROUTES ====================

@api_router.get("/flash-sale")
async def get_flash_sale():
    config = await db.flash_sale.find_one({"id": "flash_sale_config"}, {"_id": 0})
    if not config:
        # Create default flash sale (5 days from now)
        end_date = (datetime.now(timezone.utc) + timedelta(days=5)).isoformat()
        config = {
            "id": "flash_sale_config",
            "end_date": end_date,
            "discount_percent": 25
        }
        await db.flash_sale.insert_one(config)
    return config

# ==================== STATS ROUTES ====================

@api_router.get("/stats")
async def get_store_stats():
    product_count = await db.products.count_documents({})
    collections = await db.products.distinct("collection")
    return {
        "products": product_count,
        "collections": len(collections),
        "brands": 50,  # Static for now
        "support": "24/7"
    }

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
