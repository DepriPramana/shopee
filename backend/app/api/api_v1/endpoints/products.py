from typing import List, Optional
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from app.db.base import get_db
from app.schemas.product import ProductResponse, ProductCreate, ProductUpdate
from app.services.auth_service import AuthService
from app.services.product_service import ProductService

router = APIRouter()


@router.get("/", response_model=List[ProductResponse])
async def get_products(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    store_id: Optional[int] = Query(None, description="Filter by store ID"),
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Get user's products, optionally filtered by store"""
    product_service = ProductService(db)
    return await product_service.get_user_products(current_user.id, skip, limit, store_id)


@router.get("/{product_id}", response_model=ProductResponse)
async def get_product(
    product_id: int,
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Get specific product"""
    product_service = ProductService(db)
    return await product_service.get_product(product_id, current_user.id)


@router.post("/", response_model=ProductResponse)
async def create_product(
    product_data: ProductCreate,
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new product"""
    product_service = ProductService(db)
    return await product_service.create_product(product_data, current_user.id)


@router.put("/{product_id}", response_model=ProductResponse)
async def update_product(
    product_id: int,
    product_update: ProductUpdate,
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Update product"""
    product_service = ProductService(db)
    return await product_service.update_product(product_id, product_update, current_user.id)