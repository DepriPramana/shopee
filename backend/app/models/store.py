from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Text, Boolean
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.db.base import Base


class Store(Base):
    __tablename__ = "stores"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    
    # Store information
    name = Column(String(255), nullable=False)
    description = Column(Text, nullable=True)
    store_url = Column(String(500), nullable=True)  # Shopee store URL
    platform = Column(String(50), default="shopee")  # shopee, tokopedia, etc.
    
    # Store settings
    is_active = Column(Boolean, default=True)
    is_default = Column(Boolean, default=False)  # Default store for user
    
    # Store metadata
    total_products = Column(Integer, default=0)
    last_sync_at = Column(DateTime(timezone=True), nullable=True)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    user = relationship("User", back_populates="stores")
    products = relationship("Product", back_populates="store", cascade="all, delete-orphan")
    upload_sessions = relationship("UploadSession", back_populates="store")
    ads_performance = relationship("AdsPerformance", back_populates="store")
    
    def __repr__(self):
        return f"<Store(id={self.id}, name='{self.name}', user_id={self.user_id})>"