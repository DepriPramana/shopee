from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text, JSON
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.db.base import Base


class ProductVariant(Base):
    __tablename__ = "product_variants"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    store_id = Column(Integer, ForeignKey("stores.id"), nullable=False)
    upload_session_id = Column(Integer, ForeignKey("upload_sessions.id"), nullable=False)
    
    # Core product identification
    parent_sku = Column(String, nullable=True, index=True)  # Parent SKU from CSV
    variant_sku = Column(String, nullable=True, index=True)  # Variant SKU
    product_name = Column(Text, nullable=True)
    
    # Variant details
    variation_name = Column(String, nullable=True)  # e.g., "Size: L, Color: Red"
    variation_1_name = Column(String, nullable=True)  # e.g., "Size"
    variation_1_value = Column(String, nullable=True)  # e.g., "L"
    variation_2_name = Column(String, nullable=True)  # e.g., "Color"
    variation_2_value = Column(String, nullable=True)  # e.g., "Red"
    
    # Pricing and inventory
    price = Column(Float, nullable=True)
    stock = Column(Integer, nullable=True)
    
    # Performance metrics from CSV
    impressions = Column(Integer, default=0)
    clicks = Column(Integer, default=0)
    ctr = Column(Float, default=0.0)  # Click Through Rate
    orders = Column(Integer, default=0)
    conversion_rate = Column(Float, default=0.0)
    gmv = Column(Float, default=0.0)  # Gross Merchandise Value
    ads_fee = Column(Float, default=0.0)
    ads_cost = Column(Float, default=0.0)
    roas = Column(Float, default=0.0)  # Return on Ad Spend
    
    # Additional metrics
    rating = Column(Float, default=0.0)
    review_count = Column(Integer, default=0)
    cancel_rate = Column(Float, default=0.0)
    return_rate = Column(Float, default=0.0)
    
    # Raw data storage for flexibility
    raw_data = Column(JSON, nullable=True)  # Store original CSV row data
    
    # Processing status
    is_processed = Column(Integer, default=0)  # 0: not processed, 1: processed
    processing_notes = Column(Text, nullable=True)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    user = relationship("User")
    store = relationship("Store")
    upload_session = relationship("UploadSession")