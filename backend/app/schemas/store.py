from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class StoreBase(BaseModel):
    name: str
    description: Optional[str] = None
    store_url: Optional[str] = None
    platform: Optional[str] = None


class StoreCreate(StoreBase):
    is_default: Optional[bool] = False


class StoreUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    store_url: Optional[str] = None
    platform: Optional[str] = None
    is_active: Optional[bool] = None
    is_default: Optional[bool] = None


class StoreResponse(StoreBase):
    id: int
    user_id: int
    is_active: bool
    is_default: bool
    total_products: int
    last_sync_at: Optional[datetime] = None
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True