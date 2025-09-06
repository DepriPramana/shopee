from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from app.models.product import ProductStatus


class ProductBase(BaseModel):
    name: str
    sku: str
    price: float
    stock: int
    category: Optional[str] = None


class ProductCreate(ProductBase):
    ctr: Optional[float] = 0.0
    conversion_rate: Optional[float] = 0.0
    rating: Optional[float] = 0.0
    review_count: Optional[int] = 0
    daily_sales: Optional[int] = 0
    ads_cost: Optional[float] = 0.0
    roas: Optional[float] = 0.0
    shipping_speed: Optional[int] = 7
    cancel_rate: Optional[float] = 0.0


class ProductUpdate(BaseModel):
    name: Optional[str] = None
    price: Optional[float] = None
    stock: Optional[int] = None
    category: Optional[str] = None
    ctr: Optional[float] = None
    conversion_rate: Optional[float] = None
    rating: Optional[float] = None
    review_count: Optional[int] = None
    daily_sales: Optional[int] = None
    ads_cost: Optional[float] = None
    roas: Optional[float] = None
    shipping_speed: Optional[int] = None
    cancel_rate: Optional[float] = None


class ProductResponse(ProductBase):
    id: int
    user_id: int
    team_id: int
    ctr: float
    conversion_rate: float
    rating: float
    review_count: int
    daily_sales: int
    ads_cost: float
    roas: float
    shipping_speed: int
    cancel_rate: float
    score: int
    status: ProductStatus
    last_analyzed: Optional[datetime] = None
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True