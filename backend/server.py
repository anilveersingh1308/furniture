from fastapi import FastAPI, APIRouter, HTTPException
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
from datetime import datetime, timezone
import resend

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Resend configuration
RESEND_API_KEY = os.environ.get('RESEND_API_KEY', '')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
if RESEND_API_KEY:
    resend.api_key = RESEND_API_KEY

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# ==================== MODELS ====================

class Product(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    category: str
    price: float
    original_price: float
    rating: float
    discount: int
    image: str
    description: Optional[str] = ""
    sale_end_date: Optional[str] = None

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

# ==================== SEED DATA ====================

SEED_PRODUCTS = [
    {
        "id": "prod_1",
        "name": "Wooden Sofa Chair",
        "category": "Chair",
        "price": 80.00,
        "original_price": 160.00,
        "rating": 4.9,
        "discount": 50,
        "image": "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop",
        "description": "Modern wooden sofa chair with premium cushioning",
        "sale_end_date": None
    },
    {
        "id": "prod_2",
        "name": "Circular Sofa Chair",
        "category": "Chair",
        "price": 108.00,
        "original_price": 120.00,
        "rating": 5.0,
        "discount": 10,
        "image": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop",
        "description": "Elegant circular sofa chair for modern living rooms",
        "sale_end_date": None
    },
    {
        "id": "prod_3",
        "name": "Wooden Nightstand",
        "category": "Nightstand",
        "price": 54.00,
        "original_price": 60.00,
        "rating": 4.8,
        "discount": 10,
        "image": "https://images.unsplash.com/photo-1532372576444-dda954194ad0?w=400&h=400&fit=crop",
        "description": "Classic wooden nightstand with storage drawers",
        "sale_end_date": None
    },
    {
        "id": "prod_4",
        "name": "Bean Bag Chair",
        "category": "Chair",
        "price": 72.00,
        "original_price": 90.00,
        "rating": 4.7,
        "discount": 20,
        "image": "https://images.unsplash.com/photo-1519947486511-46149fa0a254?w=400&h=400&fit=crop",
        "description": "Comfortable bean bag chair for relaxation",
        "sale_end_date": None
    },
    {
        "id": "prod_5",
        "name": "Recliner Chair Wood",
        "category": "Chair",
        "price": 105.00,
        "original_price": 150.00,
        "rating": 5.0,
        "discount": 30,
        "image": "https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop",
        "description": "Premium wooden recliner with soft leather upholstery",
        "sale_end_date": None
    },
    {
        "id": "prod_6",
        "name": "Recliner Chair Steel",
        "category": "Chair",
        "price": 80.00,
        "original_price": 100.00,
        "rating": 4.9,
        "discount": 20,
        "image": "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&h=400&fit=crop",
        "description": "Modern steel frame recliner with adjustable positions",
        "sale_end_date": None
    },
    {
        "id": "prod_7",
        "name": "Modern Pendant Light",
        "category": "Lighting",
        "price": 65.00,
        "original_price": 85.00,
        "rating": 4.6,
        "discount": 24,
        "image": "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=400&h=400&fit=crop",
        "description": "Elegant copper pendant light for dining areas",
        "sale_end_date": None
    },
    {
        "id": "prod_8",
        "name": "Sectional Sofa",
        "category": "Sofa",
        "price": 450.00,
        "original_price": 600.00,
        "rating": 4.9,
        "discount": 25,
        "image": "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&h=400&fit=crop",
        "description": "L-shaped sectional sofa for large living spaces",
        "sale_end_date": None
    }
]

# ==================== ROUTES ====================

@api_router.get("/")
async def root():
    return {"message": "Furniture E-commerce API"}

# Products endpoints
@api_router.get("/products", response_model=List[Product])
async def get_products(category: Optional[str] = None):
    query = {}
    if category and category != "All Products":
        query["category"] = category
    
    products = await db.products.find(query, {"_id": 0}).to_list(100)
    if not products:
        # Seed products if none exist
        for product in SEED_PRODUCTS:
            await db.products.insert_one(product)
        products = await db.products.find(query, {"_id": 0}).to_list(100)
    return products

@api_router.get("/products/{product_id}", response_model=Product)
async def get_product(product_id: str):
    product = await db.products.find_one({"id": product_id}, {"_id": 0})
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return product

# Cart endpoints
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
    
    return {"items": enriched_items, "total": sum(i["product"]["price"] * i["quantity"] for i in enriched_items)}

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

# Wishlist endpoints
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

# Newsletter endpoints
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
                    <h1 style="color: #ffffff; margin: 0;">Welcome to Furniture!</h1>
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
                    <p style="margin: 0; font-size: 12px;">&copy; 2024 Furniture. All Rights Reserved.</p>
                </div>
            </div>
            """
            
            params = {
                "from": SENDER_EMAIL,
                "to": [request.email],
                "subject": "Welcome to Furniture - Your 20% Discount Inside!",
                "html": html_content
            }
            
            email = await asyncio.to_thread(resend.Emails.send, params)
            logger.info(f"Welcome email sent to {request.email}, email_id: {email.get('id')}")
        except Exception as e:
            logger.error(f"Failed to send welcome email: {str(e)}")
    
    return {"message": "Successfully subscribed!", "status": "success"}

# Flash Sale Config
@api_router.get("/flash-sale")
async def get_flash_sale():
    config = await db.flash_sale.find_one({"id": "flash_sale_config"}, {"_id": 0})
    if not config:
        # Create default flash sale (5 days from now)
        from datetime import timedelta
        end_date = (datetime.now(timezone.utc) + timedelta(days=5)).isoformat()
        config = {
            "id": "flash_sale_config",
            "end_date": end_date,
            "discount_percent": 25
        }
        await db.flash_sale.insert_one(config)
    return config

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
