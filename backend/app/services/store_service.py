from typing import List, Optional
from sqlalchemy.orm import Session
from sqlalchemy import and_
from fastapi import HTTPException, status
from app.models.store import Store
from app.schemas.store import StoreCreate, StoreUpdate
from datetime import datetime


class StoreService:
    def __init__(self, db: Session):
        self.db = db

    async def get_user_stores(self, user_id: int, skip: int = 0, limit: int = 100) -> List[Store]:
        """Get all stores for a user"""
        return self.db.query(Store).filter(
            Store.user_id == user_id
        ).offset(skip).limit(limit).all()

    async def get_store(self, store_id: int, user_id: int) -> Store:
        """Get a specific store by ID"""
        store = self.db.query(Store).filter(
            and_(Store.id == store_id, Store.user_id == user_id)
        ).first()
        
        if not store:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Store not found"
            )
        return store

    async def get_default_store(self, user_id: int) -> Store:
        """Get user's default store"""
        store = self.db.query(Store).filter(
            and_(Store.user_id == user_id, Store.is_default == True)
        ).first()
        
        if not store:
            # If no default store exists, create one
            store_data = StoreCreate(
                name="My Store",
                description="Default store",
                is_default=True
            )
            return await self.create_store(store_data, user_id)
        
        return store

    async def create_store(self, store_data: StoreCreate, user_id: int) -> Store:
        """Create a new store"""
        # If this is set as default, unset other default stores
        if store_data.is_default:
            await self._unset_default_stores(user_id)
        
        # Create new store
        db_store = Store(
            user_id=user_id,
            name=store_data.name,
            description=store_data.description,
            store_url=store_data.store_url,
            platform=store_data.platform,
            is_default=store_data.is_default,
            is_active=True,
            total_products=0
        )
        
        self.db.add(db_store)
        self.db.commit()
        self.db.refresh(db_store)
        return db_store

    async def update_store(self, store_id: int, store_update: StoreUpdate, user_id: int) -> Store:
        """Update a store"""
        store = await self.get_store(store_id, user_id)
        
        # If setting as default, unset other default stores
        if store_update.is_default and not store.is_default:
            await self._unset_default_stores(user_id)
        
        # Update fields
        update_data = store_update.dict(exclude_unset=True)
        for field, value in update_data.items():
            setattr(store, field, value)
        
        store.updated_at = datetime.utcnow()
        self.db.commit()
        self.db.refresh(store)
        return store

    async def set_default_store(self, store_id: int, user_id: int) -> Store:
        """Set a store as the default store"""
        store = await self.get_store(store_id, user_id)
        
        # Unset other default stores
        await self._unset_default_stores(user_id)
        
        # Set this store as default
        store.is_default = True
        store.updated_at = datetime.utcnow()
        self.db.commit()
        self.db.refresh(store)
        return store

    async def delete_store(self, store_id: int, user_id: int) -> bool:
        """Delete a store"""
        store = await self.get_store(store_id, user_id)
        
        # Check if this is the only store
        store_count = self.db.query(Store).filter(Store.user_id == user_id).count()
        if store_count <= 1:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Cannot delete the only store. Users must have at least one store."
            )
        
        # Check if store has products
        if store.total_products > 0:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Cannot delete store with existing products. Please move or delete products first."
            )
        
        self.db.delete(store)
        self.db.commit()
        return True

    async def update_product_count(self, store_id: int) -> None:
        """Update the total product count for a store"""
        from app.models.product import Product
        
        store = self.db.query(Store).filter(Store.id == store_id).first()
        if store:
            product_count = self.db.query(Product).filter(Product.store_id == store_id).count()
            store.total_products = product_count
            store.last_sync_at = datetime.utcnow()
            self.db.commit()

    async def _unset_default_stores(self, user_id: int) -> None:
        """Unset all default stores for a user"""
        self.db.query(Store).filter(
            and_(Store.user_id == user_id, Store.is_default == True)
        ).update({"is_default": False})
        self.db.commit()