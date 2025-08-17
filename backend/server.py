from fastapi import FastAPI, APIRouter, HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timedelta
import hashlib
import jwt
from passlib.context import CryptContext

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Security
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer()
JWT_SECRET = os.environ.get('JWT_SECRET', 'sellmato-secret-key-2025')

app = FastAPI(title="SellMato API")
api_router = APIRouter(prefix="/api")

# Models
class UserRole:
    ADMIN = "admin"
    SUPPLIER_API = "supplier_api"
    MARKETER = "marketer"
    INFLUENCER = "influencer"
    BUYER = "buyer"

class User(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    role: str
    name: str
    email: str
    password_hash: Optional[str] = None
    stripe_connect_id: Optional[str] = None
    bio_slug: Optional[str] = None
    status: str = "active"
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class UserCreate(BaseModel):
    role: str
    name: str
    email: EmailStr
    password: str
    bio_slug: Optional[str] = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Product(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    supplier_id: str
    supplier_sku: str
    title: str
    description: str
    images: List[str] = []
    base_price: float
    msrp: float
    inventory: int = 100
    category: str
    attributes: Dict[str, Any] = {}
    markup_min: float = 0.2  # 20% minimum markup
    markup_max: float = 1.0  # 100% maximum markup
    ship_profile: str = "standard"
    is_active: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class ProductCreate(BaseModel):
    supplier_id: str
    supplier_sku: str
    title: str
    description: str
    images: List[str] = []
    base_price: float
    msrp: float
    category: str
    inventory: int = 100
    markup_min: float = 0.2
    markup_max: float = 1.0

class InfluencerProduct(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    influencer_id: str
    product_id: str
    sell_price: float
    is_visible: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class InfluencerProductCreate(BaseModel):
    product_id: str
    sell_price: float
    is_visible: bool = True

class Storefront(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    influencer_id: str
    slug: str
    theme: str = "modern"
    sections: Dict[str, Any] = {}
    is_active: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class StorefrontCreate(BaseModel):
    slug: str
    theme: str = "modern"
    sections: Dict[str, Any] = {}

# Auth utilities
def hash_password(password: str) -> str:
    return pwd_context.hash(password)

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(hours=24)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, JWT_SECRET, algorithm="HS256")
    return encoded_jwt

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        payload = jwt.decode(credentials.credentials, JWT_SECRET, algorithms=["HS256"])
        user_id: str = payload.get("user_id")
        if user_id is None:
            raise HTTPException(status_code=401, detail="Invalid token")
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid token")
    
    user = await db.users.find_one({"id": user_id})
    if user is None:
        raise HTTPException(status_code=401, detail="User not found")
    return User(**user)

# Routes
@api_router.post("/auth/register")
async def register(user_data: UserCreate):
    # Check if user exists
    existing_user = await db.users.find_one({"email": user_data.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Hash password and create user
    hashed_password = hash_password(user_data.password)
    user_dict = user_data.dict()
    user_dict.pop('password')
    user_dict['password_hash'] = hashed_password
    
    # Generate bio_slug for influencers if not provided
    if user_data.role == UserRole.INFLUENCER and not user_data.bio_slug:
        base_slug = user_data.name.lower().replace(" ", "").replace("_", "").replace("-", "")
        user_dict['bio_slug'] = f"{base_slug}{str(uuid.uuid4())[:8]}"
    
    user = User(**user_dict)
    await db.users.insert_one(user.dict())
    
    # Create access token
    access_token = create_access_token(data={"user_id": user.id})
    return {"access_token": access_token, "token_type": "bearer", "user": user}

@api_router.post("/auth/login")
async def login(login_data: UserLogin):
    user_doc = await db.users.find_one({"email": login_data.email})
    if not user_doc or not verify_password(login_data.password, user_doc['password_hash']):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    user = User(**user_doc)
    access_token = create_access_token(data={"user_id": user.id})
    return {"access_token": access_token, "token_type": "bearer", "user": user}

@api_router.get("/auth/me")
async def get_me(current_user: User = Depends(get_current_user)):
    return current_user

@api_router.get("/products")
async def get_products(skip: int = 0, limit: int = 50):
    products = await db.products.find({"is_active": True}).skip(skip).limit(limit).to_list(limit)
    return [Product(**product) for product in products]

@api_router.post("/products")
async def create_product(product_data: ProductCreate, current_user: User = Depends(get_current_user)):
    if current_user.role not in [UserRole.ADMIN, UserRole.MARKETER]:
        raise HTTPException(status_code=403, detail="Not authorized to create products")
    
    product = Product(**product_data.dict())
    await db.products.insert_one(product.dict())
    return product

@api_router.get("/influencer/products")
async def get_influencer_products(current_user: User = Depends(get_current_user)):
    if current_user.role != UserRole.INFLUENCER:
        raise HTTPException(status_code=403, detail="Only influencers can access this endpoint")
    
    # Get all products added by this influencer
    influencer_products = await db.influencer_products.find({"influencer_id": current_user.id}).to_list(1000)
    
    # Get product details
    product_ids = [ip['product_id'] for ip in influencer_products]
    products = await db.products.find({"id": {"$in": product_ids}}).to_list(1000)
    
    # Combine data
    result = []
    for ip in influencer_products:
        product = next((p for p in products if p['id'] == ip['product_id']), None)
        if product:
            result.append({
                "influencer_product": InfluencerProduct(**ip),
                "product": Product(**product)
            })
    
    return result

@api_router.post("/influencer/products")
async def add_product_to_store(product_data: InfluencerProductCreate, current_user: User = Depends(get_current_user)):
    if current_user.role != UserRole.INFLUENCER:
        raise HTTPException(status_code=403, detail="Only influencers can add products to their store")
    
    # Check if product exists
    product = await db.products.find_one({"id": product_data.product_id})
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    # Validate pricing
    product_obj = Product(**product)
    min_price = product_obj.base_price * (1 + product_obj.markup_min)
    max_price = product_obj.base_price * (1 + product_obj.markup_max)
    
    if product_data.sell_price < min_price or product_data.sell_price > max_price:
        raise HTTPException(
            status_code=400, 
            detail=f"Sell price must be between ${min_price:.2f} and ${max_price:.2f}"
        )
    
    # Check if already added
    existing = await db.influencer_products.find_one({
        "influencer_id": current_user.id,
        "product_id": product_data.product_id
    })
    if existing:
        raise HTTPException(status_code=400, detail="Product already added to your store")
    
    influencer_product = InfluencerProduct(
        influencer_id=current_user.id,
        **product_data.dict()
    )
    await db.influencer_products.insert_one(influencer_product.dict())
    return influencer_product

@api_router.get("/storefront/{slug}")
async def get_storefront(slug: str):
    # Find user by bio_slug
    user = await db.users.find_one({"bio_slug": slug, "role": UserRole.INFLUENCER})
    if not user:
        raise HTTPException(status_code=404, detail="Storefront not found")
    
    # Get storefront details
    storefront = await db.storefronts.find_one({"influencer_id": user['id']})
    if not storefront:
        # Create default storefront
        default_storefront = Storefront(
            influencer_id=user['id'],
            slug=slug
        )
        await db.storefronts.insert_one(default_storefront.dict())
        storefront = default_storefront.dict()
    
    # Get influencer's products
    influencer_products = await db.influencer_products.find({
        "influencer_id": user['id'],
        "is_visible": True
    }).to_list(1000)
    
    # Get product details
    product_ids = [ip['product_id'] for ip in influencer_products]
    products = await db.products.find({"id": {"$in": product_ids}}).to_list(1000)
    
    # Combine data
    store_products = []
    for ip in influencer_products:
        product = next((p for p in products if p['id'] == ip['product_id']), None)
        if product:
            store_products.append({
                "influencer_product": InfluencerProduct(**ip),
                "product": Product(**product)
            })
    
    return {
        "influencer": User(**user),
        "storefront": Storefront(**storefront),
        "products": store_products
    }

@api_router.get("/influencer/dashboard")
async def get_influencer_dashboard(current_user: User = Depends(get_current_user)):
    if current_user.role != UserRole.INFLUENCER:
        raise HTTPException(status_code=403, detail="Only influencers can access dashboard")
    
    # Get basic metrics (mock data for now)
    total_products = await db.influencer_products.count_documents({"influencer_id": current_user.id})
    
    return {
        "user": current_user,
        "metrics": {
            "total_products": total_products,
            "total_sales": 0,
            "total_earnings": 0.0,
            "conversion_rate": 0.0
        }
    }

# Include router
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()