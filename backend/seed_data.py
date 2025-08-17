import asyncio
import os
from motor.motor_asyncio import AsyncIOMotorClient
from datetime import datetime
import uuid

# Sample data for testing
SAMPLE_PRODUCTS = [
    {
        "id": str(uuid.uuid4()),
        "supplier_id": "demo-marketer-1",
        "supplier_sku": "PHONE-001",
        "title": "Wireless Bluetooth Earbuds Pro",
        "description": "Premium wireless earbuds with noise cancellation and 24-hour battery life. Perfect for music lovers and professionals.",
        "images": ["https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop&crop=center"],
        "base_price": 29.99,
        "msrp": 79.99,
        "inventory": 150,
        "category": "Electronics",
        "attributes": {"color": "Black", "battery_life": "24 hours", "noise_cancellation": True},
        "markup_min": 0.3,
        "markup_max": 1.5,
        "ship_profile": "standard",
        "is_active": True,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "id": str(uuid.uuid4()),
        "supplier_id": "demo-marketer-1",
        "supplier_sku": "WATCH-002",
        "title": "Smart Fitness Watch with Health Monitoring",
        "description": "Track your fitness goals with this advanced smartwatch featuring heart rate monitoring, sleep tracking, and GPS.",
        "images": ["https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=400&fit=crop&crop=center"],
        "base_price": 49.99,
        "msrp": 149.99,
        "inventory": 75,
        "category": "Wearables",
        "attributes": {"display": "OLED", "water_resistance": "IP68", "battery_life": "7 days"},
        "markup_min": 0.4,
        "markup_max": 1.8,
        "ship_profile": "standard",
        "is_active": True,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "id": str(uuid.uuid4()),
        "supplier_id": "demo-marketer-1",
        "supplier_sku": "SKINCARE-003",
        "title": "Vitamin C Brightening Serum",
        "description": "Powerful anti-aging serum with 20% Vitamin C, hyaluronic acid, and vitamin E for radiant, youthful skin.",
        "images": ["https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop&crop=center"],
        "base_price": 19.99,
        "msrp": 59.99,
        "inventory": 200,
        "category": "Beauty",
        "attributes": {"size": "30ml", "vitamin_c_percentage": 20, "organic": True},
        "markup_min": 0.5,
        "markup_max": 2.0,
        "ship_profile": "standard",
        "is_active": True,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "id": str(uuid.uuid4()),
        "supplier_id": "demo-marketer-1",
        "supplier_sku": "HOME-004",
        "title": "Smart LED Strip Lights - 16ft",
        "description": "Color-changing LED strip lights with smartphone app control. Perfect for creating ambient lighting in any room.",
        "images": ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop&crop=center"],
        "base_price": 15.99,
        "msrp": 45.99,
        "inventory": 300,
        "category": "Home & Garden",
        "attributes": {"length": "16ft", "colors": "16 million", "app_control": True},
        "markup_min": 0.4,
        "markup_max": 1.6,
        "ship_profile": "standard",
        "is_active": True,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "id": str(uuid.uuid4()),
        "supplier_id": "demo-marketer-1",
        "supplier_sku": "FITNESS-005",
        "title": "Resistance Bands Set with Door Anchor",
        "description": "Complete home gym set with 5 resistance bands, door anchor, and workout guide. Perfect for strength training.",
        "images": ["https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=400&fit=crop&crop=center"],
        "base_price": 12.99,
        "msrp": 39.99,
        "inventory": 120,
        "category": "Sports & Fitness",
        "attributes": {"bands_included": 5, "max_resistance": "150lbs", "includes_guide": True},
        "markup_min": 0.6,
        "markup_max": 2.2,
        "ship_profile": "standard",
        "is_active": True,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "id": str(uuid.uuid4()),
        "supplier_id": "demo-marketer-1",
        "supplier_sku": "PHONE-006",
        "title": "Wireless Phone Charger Pad",
        "description": "Fast wireless charging pad compatible with all Qi-enabled devices. Sleek design with LED indicator.",
        "images": ["https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop&crop=center"],
        "base_price": 8.99,
        "msrp": 29.99,
        "inventory": 180,
        "category": "Electronics",
        "attributes": {"charging_speed": "10W", "compatibility": "Qi-enabled devices", "led_indicator": True},
        "markup_min": 0.5,
        "markup_max": 2.5,
        "ship_profile": "standard",
        "is_active": True,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "id": str(uuid.uuid4()),
        "supplier_id": "demo-marketer-1",
        "supplier_sku": "FASHION-007",
        "title": "Minimalist Leather Crossbody Bag",
        "description": "Stylish and functional crossbody bag made from genuine leather. Perfect for everyday use with multiple compartments.",
        "images": ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop&crop=center"],
        "base_price": 24.99,
        "msrp": 79.99,
        "inventory": 90,
        "category": "Fashion",
        "attributes": {"material": "Genuine Leather", "compartments": 3, "adjustable_strap": True},
        "markup_min": 0.4,
        "markup_max": 1.8,
        "ship_profile": "standard",
        "is_active": True,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    },
    {
        "id": str(uuid.uuid4()),
        "supplier_id": "demo-marketer-1",
        "supplier_sku": "KITCHEN-008",
        "title": "Stainless Steel Water Bottle - 32oz",
        "description": "Double-wall insulated water bottle keeps drinks cold for 24 hours or hot for 12 hours. Leak-proof design.",
        "images": ["https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop&crop=center"],
        "base_price": 16.99,
        "msrp": 49.99,
        "inventory": 160,
        "category": "Kitchen & Dining",
        "attributes": {"capacity": "32oz", "insulation": "Double-wall", "leak_proof": True},
        "markup_min": 0.3,
        "markup_max": 1.4,
        "ship_profile": "standard",
        "is_active": True,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }
]

async def seed_database():
    # Connect to MongoDB
    mongo_url = os.environ.get('MONGO_URL', 'mongodb://localhost:27017')
    client = AsyncIOMotorClient(mongo_url)
    db = client[os.environ.get('DB_NAME', 'test_database')]
    
    # Clear existing products
    await db.products.delete_many({})
    
    # Insert sample products
    if SAMPLE_PRODUCTS:
        await db.products.insert_many(SAMPLE_PRODUCTS)
        print(f"✅ Inserted {len(SAMPLE_PRODUCTS)} sample products")
    
    # Create demo users if they don't exist
    demo_influencer = await db.users.find_one({"email": "influencer@demo.com"})
    if not demo_influencer:
        from passlib.context import CryptContext
        pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
        
        demo_user = {
            "id": str(uuid.uuid4()),
            "role": "influencer",
            "name": "Sarah Johnson",
            "email": "influencer@demo.com",
            "password_hash": pwd_context.hash("password123"),
            "bio_slug": "sarahjohnson",
            "status": "active",
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        }
        await db.users.insert_one(demo_user)
        print("✅ Created demo influencer account (influencer@demo.com / password123)")
    
    demo_marketer = await db.users.find_one({"email": "marketer@demo.com"})
    if not demo_marketer:
        from passlib.context import CryptContext
        pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
        
        marketer_user = {
            "id": str(uuid.uuid4()),
            "role": "marketer",
            "name": "Demo Marketer",
            "email": "marketer@demo.com",
            "password_hash": pwd_context.hash("password123"),
            "status": "active",
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        }
        await db.users.insert_one(marketer_user)
        print("✅ Created demo marketer account (marketer@demo.com / password123)")
    
    client.close()
    print("🌱 Database seeding completed!")

if __name__ == "__main__":
    import sys
    sys.path.append('/app/backend')
    from dotenv import load_dotenv
    from pathlib import Path
    
    ROOT_DIR = Path(__file__).parent
    load_dotenv(ROOT_DIR / '.env')
    
    asyncio.run(seed_database())