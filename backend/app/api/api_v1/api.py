from fastapi import APIRouter
from app.api.api_v1.endpoints import auth, users, teams, stores, products, upload, ai, notifications, product_variants, ads

api_router = APIRouter()

api_router.include_router(auth.router, prefix="/auth", tags=["authentication"])
api_router.include_router(users.router, prefix="/users", tags=["users"])
api_router.include_router(teams.router, prefix="/teams", tags=["teams"])
api_router.include_router(stores.router, prefix="/stores", tags=["stores"])
api_router.include_router(products.router, prefix="/products", tags=["products"])
api_router.include_router(product_variants.router, prefix="/product-variants", tags=["product-variants"])
api_router.include_router(upload.router, prefix="/upload", tags=["upload"])
api_router.include_router(ads.router, prefix="/ads", tags=["ads"])
api_router.include_router(ai.router, prefix="/ai", tags=["ai"])
api_router.include_router(notifications.router, prefix="/notifications", tags=["notifications"])