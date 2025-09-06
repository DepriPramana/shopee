from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from app.db.base import get_db
from app.models.product_variant import ProductVariant
from app.services.auth_service import AuthService

router = APIRouter()


@router.get("/")
async def get_product_variants(
    store_id: Optional[int] = Query(None),
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Get product variants for the current user"""
    query = db.query(ProductVariant).filter(
        ProductVariant.user_id == current_user.id
    )
    
    if store_id:
        query = query.filter(ProductVariant.store_id == store_id)
    
    variants = query.offset(skip).limit(limit).all()
    
    return {
        "variants": [
            {
                "id": variant.id,
                "store_id": variant.store_id,
                "upload_session_id": variant.upload_session_id,
                "parent_sku": variant.parent_sku,
                "variant_sku": variant.variant_sku,
                "product_name": variant.product_name,
                "variation_name": variant.variation_name,
                "variation_1_name": variant.variation_1_name,
                "variation_1_value": variant.variation_1_value,
                "variation_2_name": variant.variation_2_name,
                "variation_2_value": variant.variation_2_value,
                "price": variant.price,
                "stock": variant.stock,
                "impressions": variant.impressions,
                "clicks": variant.clicks,
                "ctr": variant.ctr,
                "orders": variant.orders,
                "conversion_rate": variant.conversion_rate,
                "gmv": variant.gmv,
                "ads_fee": variant.ads_fee,
                "ads_cost": variant.ads_cost,
                "roas": variant.roas,
                "rating": variant.rating,
                "review_count": variant.review_count,
                "cancel_rate": variant.cancel_rate,
                "return_rate": variant.return_rate,
                "is_processed": variant.is_processed,
                "processing_notes": variant.processing_notes,
                "created_at": variant.created_at,
                "updated_at": variant.updated_at
            }
            for variant in variants
        ],
        "total": query.count()
    }


@router.get("/{variant_id}")
async def get_product_variant(
    variant_id: int,
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Get a specific product variant"""
    variant = db.query(ProductVariant).filter(
        ProductVariant.id == variant_id,
        ProductVariant.user_id == current_user.id
    ).first()
    
    if not variant:
        raise HTTPException(status_code=404, detail="Product variant not found")
    
    return {
        "id": variant.id,
        "store_id": variant.store_id,
        "upload_session_id": variant.upload_session_id,
        "parent_sku": variant.parent_sku,
        "variant_sku": variant.variant_sku,
        "product_name": variant.product_name,
        "variation_name": variant.variation_name,
        "variation_1_name": variant.variation_1_name,
        "variation_1_value": variant.variation_1_value,
        "variation_2_name": variant.variation_2_name,
        "variation_2_value": variant.variation_2_value,
        "price": variant.price,
        "stock": variant.stock,
        "impressions": variant.impressions,
        "clicks": variant.clicks,
        "ctr": variant.ctr,
        "orders": variant.orders,
        "conversion_rate": variant.conversion_rate,
        "gmv": variant.gmv,
        "ads_fee": variant.ads_fee,
        "ads_cost": variant.ads_cost,
        "roas": variant.roas,
        "rating": variant.rating,
        "review_count": variant.review_count,
        "cancel_rate": variant.cancel_rate,
        "return_rate": variant.return_rate,
        "raw_data": variant.raw_data,
        "is_processed": variant.is_processed,
        "processing_notes": variant.processing_notes,
        "created_at": variant.created_at,
        "updated_at": variant.updated_at
    }


@router.delete("/{variant_id}")
async def delete_product_variant(
    variant_id: int,
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Delete a product variant"""
    variant = db.query(ProductVariant).filter(
        ProductVariant.id == variant_id,
        ProductVariant.user_id == current_user.id
    ).first()
    
    if not variant:
        raise HTTPException(status_code=404, detail="Product variant not found")
    
    db.delete(variant)
    db.commit()
    
    return {"message": "Product variant deleted successfully"}