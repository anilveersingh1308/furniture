"""
ShopEmore Database Initialization Script
Creates all required collections, indexes, and seed data in MongoDB
"""

import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from datetime import datetime, timezone, timedelta
import dns.resolver

# Configure DNS to use Google's public DNS servers for MongoDB Atlas SRV resolution
dns.resolver.default_resolver = dns.resolver.Resolver(configure=False)
dns.resolver.default_resolver.nameservers = ['8.8.8.8', '8.8.4.4']

# MongoDB Connection
MONGO_URL = "mongodb+srv://anilveersinghstudycode_db_user:n0mK0XdcG75LDJqd@furnishit.mszgnzb.mongodb.net/?retryWrites=true&w=majority"
DB_NAME = "shopemore"

# Seed Products Data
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
        "sale_end_date": None,
        "created_at": datetime.now(timezone.utc).isoformat()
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
        "sale_end_date": None,
        "created_at": datetime.now(timezone.utc).isoformat()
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
        "images": ["https://images.unsplash.com/photo-1532372576444-dda954194ad0?w=800&h=800&fit=crop"],
        "description": "Classic wooden nightstand with two spacious drawers for all your bedside essentials. Made from solid pine wood with a natural finish.",
        "features": ["Two soft-close drawers", "Solid pine construction", "Natural wood grain finish", "Cable management hole", "Anti-tip hardware included"],
        "dimensions": "20\"W x 16\"D x 24\"H",
        "material": "Pine Wood",
        "color": "Natural Pine",
        "stock": 78,
        "sale_end_date": None,
        "created_at": datetime.now(timezone.utc).isoformat()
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
        "images": ["https://images.unsplash.com/photo-1519947486511-46149fa0a254?w=800&h=800&fit=crop"],
        "description": "Ultra-comfortable bean bag chair perfect for lounging. Features premium faux leather cover and high-resilience foam filling.",
        "features": ["Premium faux leather", "High-resilience foam filling", "Double-stitched seams", "Removable cover", "Indoor use only"],
        "dimensions": "40\"W x 40\"D x 35\"H",
        "material": "Faux Leather, Foam",
        "color": "Charcoal Gray",
        "stock": 56,
        "sale_end_date": None,
        "created_at": datetime.now(timezone.utc).isoformat()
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
        "images": ["https://images.unsplash.com/photo-1549497538-303791108f95?w=800&h=800&fit=crop"],
        "description": "Premium wooden recliner with soft leather upholstery. Features multiple reclining positions and built-in lumbar support.",
        "features": ["3-position reclining", "Genuine leather upholstery", "Built-in lumbar support", "Solid walnut frame", "Weight capacity: 350 lbs"],
        "dimensions": "34\"W x 38\"D x 42\"H",
        "material": "Walnut Wood, Leather",
        "color": "Dark Walnut / Brown",
        "stock": 23,
        "sale_end_date": None,
        "created_at": datetime.now(timezone.utc).isoformat()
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
        "images": ["https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&h=800&fit=crop"],
        "description": "Modern steel frame recliner with adjustable positions. Sleek industrial design meets ultimate comfort.",
        "features": ["Powder-coated steel frame", "Breathable mesh back", "Adjustable headrest", "Footrest extension", "Easy-clean surface"],
        "dimensions": "30\"W x 36\"D x 40\"H",
        "material": "Steel, Mesh Fabric",
        "color": "Matte Black",
        "stock": 89,
        "sale_end_date": None,
        "created_at": datetime.now(timezone.utc).isoformat()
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
        "images": ["https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=800&h=800&fit=crop"],
        "description": "Elegant copper pendant light perfect for dining areas and kitchen islands. Creates warm ambient lighting.",
        "features": ["Genuine copper shade", "Adjustable cord length", "Compatible with LED bulbs", "UL listed", "Dimmer compatible"],
        "dimensions": "12\" diameter x 10\"H",
        "material": "Copper, Brass",
        "color": "Antique Copper",
        "stock": 112,
        "sale_end_date": None,
        "created_at": datetime.now(timezone.utc).isoformat()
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
        "images": ["https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&h=800&fit=crop"],
        "description": "L-shaped sectional sofa perfect for large living spaces. Features reversible chaise and premium upholstery.",
        "features": ["Reversible chaise lounge", "Stain-resistant fabric", "Solid wood legs", "Removable cushion covers", "Seats 5-6 people"],
        "dimensions": "108\"W x 84\"D x 34\"H",
        "material": "Polyester Blend, Wood",
        "color": "Cloud Gray",
        "stock": 15,
        "sale_end_date": None,
        "created_at": datetime.now(timezone.utc).isoformat()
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
        "images": ["https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&h=800&fit=crop"],
        "description": "Modern queen platform bed with upholstered headboard. No box spring required. Features under-bed storage space.",
        "features": ["No box spring needed", "Under-bed storage space", "Upholstered headboard", "Noise-free design", "Easy 30-min assembly"],
        "dimensions": "64\"W x 86\"D x 45\"H",
        "material": "Engineered Wood, Linen",
        "color": "Light Gray",
        "stock": 28,
        "sale_end_date": None,
        "created_at": datetime.now(timezone.utc).isoformat()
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
        "images": ["https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&h=800&fit=crop"],
        "description": "Elegant 6-piece dining table set with solid wood construction. Includes table and 4 upholstered chairs.",
        "features": ["Solid rubberwood table", "4 upholstered chairs included", "Scratch-resistant finish", "Seats 4-6 people", "Easy wipe-clean surface"],
        "dimensions": "60\"W x 36\"D x 30\"H",
        "material": "Rubberwood, Fabric",
        "color": "Espresso Brown",
        "stock": 19,
        "sale_end_date": None,
        "created_at": datetime.now(timezone.utc).isoformat()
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
        "images": ["https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800&h=800&fit=crop"],
        "description": "Modern home office desk with built-in cable management. Features spacious work surface and minimalist design.",
        "features": ["Built-in cable management", "Large work surface", "Steel frame legs", "Adjustable feet", "Weight capacity: 200 lbs"],
        "dimensions": "55\"W x 24\"D x 30\"H",
        "material": "Engineered Wood, Steel",
        "color": "White / Oak",
        "stock": 67,
        "sale_end_date": None,
        "created_at": datetime.now(timezone.utc).isoformat()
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
        "images": ["https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&h=800&fit=crop"],
        "description": "Contemporary floor lamp with adjustable arc design. Perfect for reading corners and living rooms.",
        "features": ["Adjustable arc design", "Marble base", "3-way dimmer switch", "LED compatible", "70\" max height"],
        "dimensions": "12\"W base x 70\"H",
        "material": "Metal, Marble",
        "color": "Brass / White Marble",
        "stock": 45,
        "sale_end_date": None,
        "created_at": datetime.now(timezone.utc).isoformat()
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
        "images": ["https://images.unsplash.com/photo-1588854337236-6889d631faa8?w=800&h=800&fit=crop"],
        "description": "Mid-century modern TV stand with ample storage. Fits TVs up to 65 inches with cable management system.",
        "features": ["Fits up to 65\" TV", "Two cabinet doors", "Open shelving", "Cable management holes", "Tapered wood legs"],
        "dimensions": "60\"W x 16\"D x 24\"H",
        "material": "Engineered Wood, Walnut Veneer",
        "color": "Walnut",
        "stock": 38,
        "sale_end_date": None,
        "created_at": datetime.now(timezone.utc).isoformat()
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
        "images": ["https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&h=800&fit=crop"],
        "description": "Tall 5-tier bookshelf with industrial design. Perfect for books, plants, and decorative displays.",
        "features": ["5 spacious shelves", "Industrial pipe frame", "Wall anchor included", "Adjustable feet", "Easy assembly"],
        "dimensions": "32\"W x 12\"D x 72\"H",
        "material": "Engineered Wood, Metal",
        "color": "Rustic Brown / Black",
        "stock": 52,
        "sale_end_date": None,
        "created_at": datetime.now(timezone.utc).isoformat()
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
        "images": ["https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&h=800&fit=crop"],
        "description": "Modern glass coffee table with tempered glass top and geometric metal base. A statement piece for any living room.",
        "features": ["Tempered glass top", "Geometric metal base", "Lower storage shelf", "Easy to clean", "Scratch resistant"],
        "dimensions": "48\"W x 24\"D x 18\"H",
        "material": "Tempered Glass, Steel",
        "color": "Clear / Gold",
        "stock": 41,
        "sale_end_date": None,
        "created_at": datetime.now(timezone.utc).isoformat()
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
        "images": ["https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=800&fit=crop"],
        "description": "Luxurious velvet accent chair with tufted back. Adds elegance and comfort to any room.",
        "features": ["Tufted back design", "Velvet upholstery", "Gold metal legs", "Firm cushion support", "No assembly required"],
        "dimensions": "28\"W x 30\"D x 32\"H",
        "material": "Velvet, Steel",
        "color": "Navy Blue",
        "stock": 34,
        "sale_end_date": None,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
]

# Seed Coupons Data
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
    },
    {
        "id": "coupon_4",
        "code": "FURNITURE25",
        "discount_type": "percentage",
        "discount_value": 25,
        "min_order_amount": 300,
        "max_uses": 100,
        "uses_count": 0,
        "valid_from": "2024-01-01T00:00:00Z",
        "valid_until": "2027-12-31T23:59:59Z",
        "is_active": True
    }
]

async def init_database():
    """Initialize the database with all required collections, indexes, and seed data"""
    
    print("=" * 60)
    print("ShopEmore Database Initialization")
    print("=" * 60)
    
    # Connect to MongoDB
    print("\n📡 Connecting to MongoDB Atlas...")
    client = AsyncIOMotorClient(MONGO_URL, serverSelectionTimeoutMS=10000, connectTimeoutMS=10000)
    db = client[DB_NAME]
    
    # Test connection
    try:
        await client.admin.command('ping')
        print("✅ Successfully connected to MongoDB Atlas!")
    except Exception as e:
        print(f"❌ Failed to connect to MongoDB: {e}")
        return
    
    # Define all collections with their indexes
    collections_config = {
        "users": {
            "indexes": [
                {"keys": [("id", 1)], "unique": True},
                {"keys": [("email", 1)], "unique": True}
            ],
            "validator": {
                "$jsonSchema": {
                    "bsonType": "object",
                    "required": ["id", "email", "password", "first_name", "last_name"],
                    "properties": {
                        "id": {"bsonType": "string"},
                        "email": {"bsonType": "string"},
                        "password": {"bsonType": "string"},
                        "first_name": {"bsonType": "string"},
                        "last_name": {"bsonType": "string"},
                        "phone": {"bsonType": "string"},
                        "created_at": {"bsonType": "string"}
                    }
                }
            }
        },
        "addresses": {
            "indexes": [
                {"keys": [("id", 1)], "unique": True},
                {"keys": [("user_id", 1)]}
            ],
            "validator": {
                "$jsonSchema": {
                    "bsonType": "object",
                    "required": ["id", "user_id", "first_name", "last_name", "address_line1", "city", "state", "zip_code", "phone"],
                    "properties": {
                        "id": {"bsonType": "string"},
                        "user_id": {"bsonType": "string"},
                        "type": {"bsonType": "string"},
                        "first_name": {"bsonType": "string"},
                        "last_name": {"bsonType": "string"},
                        "address_line1": {"bsonType": "string"},
                        "address_line2": {"bsonType": "string"},
                        "city": {"bsonType": "string"},
                        "state": {"bsonType": "string"},
                        "zip_code": {"bsonType": "string"},
                        "country": {"bsonType": "string"},
                        "phone": {"bsonType": "string"},
                        "is_default": {"bsonType": "bool"}
                    }
                }
            }
        },
        "products": {
            "indexes": [
                {"keys": [("id", 1)], "unique": True},
                {"keys": [("category", 1)]},
                {"keys": [("collection", 1)]},
                {"keys": [("price", 1)]},
                {"keys": [("rating", -1)]},
                {"keys": [("name", "text"), ("description", "text"), ("category", "text")]}
            ],
            "validator": {
                "$jsonSchema": {
                    "bsonType": "object",
                    "required": ["id", "name", "category", "price"],
                    "properties": {
                        "id": {"bsonType": "string"},
                        "name": {"bsonType": "string"},
                        "category": {"bsonType": "string"},
                        "collection": {"bsonType": "string"},
                        "price": {"bsonType": "double"},
                        "original_price": {"bsonType": "double"},
                        "rating": {"bsonType": "double"},
                        "review_count": {"bsonType": "int"},
                        "discount": {"bsonType": "int"},
                        "image": {"bsonType": "string"},
                        "images": {"bsonType": "array"},
                        "description": {"bsonType": "string"},
                        "features": {"bsonType": "array"},
                        "dimensions": {"bsonType": "string"},
                        "material": {"bsonType": "string"},
                        "color": {"bsonType": "string"},
                        "stock": {"bsonType": "int"}
                    }
                }
            }
        },
        "reviews": {
            "indexes": [
                {"keys": [("id", 1)], "unique": True},
                {"keys": [("product_id", 1)]},
                {"keys": [("user_id", 1)]},
                {"keys": [("product_id", 1), ("user_id", 1)], "unique": True},
                {"keys": [("created_at", -1)]}
            ],
            "validator": {
                "$jsonSchema": {
                    "bsonType": "object",
                    "required": ["id", "product_id", "user_id", "user_name", "rating", "comment"],
                    "properties": {
                        "id": {"bsonType": "string"},
                        "product_id": {"bsonType": "string"},
                        "user_id": {"bsonType": "string"},
                        "user_name": {"bsonType": "string"},
                        "rating": {"bsonType": "int"},
                        "title": {"bsonType": "string"},
                        "comment": {"bsonType": "string"},
                        "created_at": {"bsonType": "string"},
                        "verified_purchase": {"bsonType": "bool"}
                    }
                }
            }
        },
        "cart": {
            "indexes": [
                {"keys": [("id", 1)], "unique": True},
                {"keys": [("session_id", 1)]},
                {"keys": [("product_id", 1), ("session_id", 1)], "unique": True}
            ],
            "validator": {
                "$jsonSchema": {
                    "bsonType": "object",
                    "required": ["id", "product_id", "session_id", "quantity"],
                    "properties": {
                        "id": {"bsonType": "string"},
                        "product_id": {"bsonType": "string"},
                        "session_id": {"bsonType": "string"},
                        "quantity": {"bsonType": "int"}
                    }
                }
            }
        },
        "wishlist": {
            "indexes": [
                {"keys": [("id", 1)], "unique": True},
                {"keys": [("session_id", 1)]},
                {"keys": [("product_id", 1), ("session_id", 1)], "unique": True}
            ],
            "validator": {
                "$jsonSchema": {
                    "bsonType": "object",
                    "required": ["id", "product_id", "session_id"],
                    "properties": {
                        "id": {"bsonType": "string"},
                        "product_id": {"bsonType": "string"},
                        "session_id": {"bsonType": "string"}
                    }
                }
            }
        },
        "orders": {
            "indexes": [
                {"keys": [("id", 1)], "unique": True},
                {"keys": [("order_number", 1)], "unique": True},
                {"keys": [("user_id", 1)]},
                {"keys": [("session_id", 1)]},
                {"keys": [("status", 1)]},
                {"keys": [("created_at", -1)]}
            ],
            "validator": {
                "$jsonSchema": {
                    "bsonType": "object",
                    "required": ["id", "order_number", "session_id", "items", "total", "status", "shipping_address"],
                    "properties": {
                        "id": {"bsonType": "string"},
                        "order_number": {"bsonType": "string"},
                        "user_id": {"bsonType": "string"},
                        "session_id": {"bsonType": "string"},
                        "items": {"bsonType": "array"},
                        "subtotal": {"bsonType": "double"},
                        "discount_amount": {"bsonType": "double"},
                        "shipping_cost": {"bsonType": "double"},
                        "tax": {"bsonType": "double"},
                        "total": {"bsonType": "double"},
                        "status": {"bsonType": "string"},
                        "shipping_address": {"bsonType": "object"},
                        "billing_address": {"bsonType": "object"},
                        "payment_method": {"bsonType": "string"},
                        "payment_status": {"bsonType": "string"},
                        "coupon_code": {"bsonType": "string"},
                        "notes": {"bsonType": "string"},
                        "created_at": {"bsonType": "string"},
                        "updated_at": {"bsonType": "string"}
                    }
                }
            }
        },
        "coupons": {
            "indexes": [
                {"keys": [("id", 1)], "unique": True},
                {"keys": [("code", 1)], "unique": True},
                {"keys": [("is_active", 1)]}
            ],
            "validator": {
                "$jsonSchema": {
                    "bsonType": "object",
                    "required": ["id", "code", "discount_type", "discount_value"],
                    "properties": {
                        "id": {"bsonType": "string"},
                        "code": {"bsonType": "string"},
                        "discount_type": {"bsonType": "string"},
                        "discount_value": {"bsonType": "double"},
                        "min_order_amount": {"bsonType": "double"},
                        "max_uses": {"bsonType": "int"},
                        "uses_count": {"bsonType": "int"},
                        "valid_from": {"bsonType": "string"},
                        "valid_until": {"bsonType": "string"},
                        "is_active": {"bsonType": "bool"}
                    }
                }
            }
        },
        "newsletter_subscribers": {
            "indexes": [
                {"keys": [("id", 1)], "unique": True},
                {"keys": [("email", 1)], "unique": True}
            ],
            "validator": {
                "$jsonSchema": {
                    "bsonType": "object",
                    "required": ["id", "email"],
                    "properties": {
                        "id": {"bsonType": "string"},
                        "email": {"bsonType": "string"},
                        "subscribed_at": {"bsonType": "string"}
                    }
                }
            }
        },
        "flash_sale": {
            "indexes": [
                {"keys": [("id", 1)], "unique": True}
            ],
            "validator": {
                "$jsonSchema": {
                    "bsonType": "object",
                    "required": ["id", "end_date", "discount_percent"],
                    "properties": {
                        "id": {"bsonType": "string"},
                        "end_date": {"bsonType": "string"},
                        "discount_percent": {"bsonType": "int"}
                    }
                }
            }
        },
        "contact_messages": {
            "indexes": [
                {"keys": [("id", 1)], "unique": True},
                {"keys": [("created_at", -1)]}
            ],
            "validator": {
                "$jsonSchema": {
                    "bsonType": "object",
                    "required": ["id", "name", "email", "subject", "message"],
                    "properties": {
                        "id": {"bsonType": "string"},
                        "name": {"bsonType": "string"},
                        "email": {"bsonType": "string"},
                        "subject": {"bsonType": "string"},
                        "message": {"bsonType": "string"},
                        "created_at": {"bsonType": "string"}
                    }
                }
            }
        }
    }
    
    # Create collections and indexes
    print("\n📦 Creating collections and indexes...")
    
    existing_collections = await db.list_collection_names()
    
    for collection_name, config in collections_config.items():
        print(f"\n  📁 {collection_name}:")
        
        # Create collection if it doesn't exist
        if collection_name not in existing_collections:
            try:
                await db.create_collection(collection_name)
                print(f"     ✅ Collection created")
            except Exception as e:
                print(f"     ⚠️  Collection may already exist: {str(e)[:50]}")
        else:
            print(f"     ℹ️  Collection already exists")
        
        # Create indexes
        collection = db[collection_name]
        for idx_config in config.get("indexes", []):
            try:
                keys = idx_config["keys"]
                unique = idx_config.get("unique", False)
                await collection.create_index(keys, unique=unique)
                key_names = [k[0] for k in keys]
                print(f"     ✅ Index created: {', '.join(key_names)}{' (unique)' if unique else ''}")
            except Exception as e:
                print(f"     ⚠️  Index may exist: {str(e)[:50]}")
    
    # Seed Products
    print("\n🌱 Seeding products...")
    products_collection = db.products
    existing_products = await products_collection.count_documents({})
    
    if existing_products == 0:
        await products_collection.insert_many(SEED_PRODUCTS)
        print(f"   ✅ Inserted {len(SEED_PRODUCTS)} products")
    else:
        print(f"   ℹ️  Products already exist ({existing_products} products)")
        # Update existing products with new data
        for product in SEED_PRODUCTS:
            await products_collection.update_one(
                {"id": product["id"]},
                {"$set": product},
                upsert=True
            )
        print(f"   ✅ Updated/upserted {len(SEED_PRODUCTS)} products")
    
    # Seed Coupons
    print("\n🎟️  Seeding coupons...")
    coupons_collection = db.coupons
    existing_coupons = await coupons_collection.count_documents({})
    
    if existing_coupons == 0:
        await coupons_collection.insert_many(SEED_COUPONS)
        print(f"   ✅ Inserted {len(SEED_COUPONS)} coupons")
    else:
        print(f"   ℹ️  Coupons already exist ({existing_coupons} coupons)")
        for coupon in SEED_COUPONS:
            await coupons_collection.update_one(
                {"id": coupon["id"]},
                {"$set": coupon},
                upsert=True
            )
        print(f"   ✅ Updated/upserted {len(SEED_COUPONS)} coupons")
    
    # Seed Flash Sale Config
    print("\n⚡ Setting up flash sale...")
    flash_sale_collection = db.flash_sale
    flash_sale_config = {
        "id": "flash_sale_config",
        "end_date": (datetime.now(timezone.utc) + timedelta(days=5)).isoformat(),
        "discount_percent": 25
    }
    await flash_sale_collection.update_one(
        {"id": "flash_sale_config"},
        {"$set": flash_sale_config},
        upsert=True
    )
    print("   ✅ Flash sale configured (5 days from now, 25% discount)")
    
    # Summary
    print("\n" + "=" * 60)
    print("📊 Database Summary")
    print("=" * 60)
    
    all_collections = await db.list_collection_names()
    print(f"\n📁 Total Collections: {len(all_collections)}")
    
    for col_name in sorted(all_collections):
        count = await db[col_name].count_documents({})
        indexes = await db[col_name].index_information()
        print(f"   • {col_name}: {count} documents, {len(indexes)} indexes")
    
    print("\n" + "=" * 60)
    print("✅ Database initialization complete!")
    print("=" * 60)
    
    # Close connection
    client.close()

if __name__ == "__main__":
    asyncio.run(init_database())
