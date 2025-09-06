from typing import List
from fastapi import APIRouter, Depends, Query, HTTPException
from sqlalchemy.orm import Session
from app.db.base import get_db
from app.schemas.store import StoreResponse, StoreCreate, StoreUpdate
from app.services.auth_service import AuthService
from app.services.store_service import StoreService

router = APIRouter()


@router.get("/", response_model=List[StoreResponse])
async def get_stores(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Get user's stores"""
    store_service = StoreService(db)
    return await store_service.get_user_stores(current_user.id, skip, limit)


@router.get("/default", response_model=StoreResponse)
async def get_default_store(
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Get user's default store"""
    store_service = StoreService(db)
    return await store_service.get_default_store(current_user.id)


@router.get("/{store_id}", response_model=StoreResponse)
async def get_store(
    store_id: int,
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Get specific store"""
    store_service = StoreService(db)
    return await store_service.get_store(store_id, current_user.id)


@router.post("/", response_model=StoreResponse)
async def create_store(
    store_data: StoreCreate,
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new store"""
    store_service = StoreService(db)
    return await store_service.create_store(store_data, current_user.id)


@router.put("/{store_id}", response_model=StoreResponse)
async def update_store(
    store_id: int,
    store_update: StoreUpdate,
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Update a store"""
    store_service = StoreService(db)
    return await store_service.update_store(store_id, store_update, current_user.id)


@router.put("/{store_id}/set-default")
async def set_default_store(
    store_id: int,
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Set a store as default"""
    store_service = StoreService(db)
    return await store_service.set_default_store(store_id, current_user.id)


@router.delete("/{store_id}")
async def delete_store(
    store_id: int,
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Delete a store"""
    store_service = StoreService(db)
    return await store_service.delete_store(store_id, current_user.id)