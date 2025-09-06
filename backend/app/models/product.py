from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Enum, Text
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.db.base import Base
import enum


class ProductStatus(str, enum.Enum):
    HEALTHY = "healthy"
    AT_RISK = "at-risk"
    PROBLEMATIC = "problematic"


class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    team_id = Column(Integer, ForeignKey("teams.id"), nullable=False)
    store_id = Column(Integer, ForeignKey("stores.id"), nullable=False)
    
    # Basic product info
    name = Column(String, nullable=False)
    sku = Column(String, nullable=False, index=True)
    price = Column(Float, nullable=False)
    stock = Column(Integer, nullable=False)
    category = Column(String, nullable=True)
    
    # Performance metrics
    ctr = Column(Float, default=0.0)  # Click Through Rate
    conversion_rate = Column(Float, default=0.0)
    rating = Column(Float, default=0.0)
    review_count = Column(Integer, default=0)
    daily_sales = Column(Integer, default=0)
    ads_cost = Column(Float, default=0.0)
    roas = Column(Float, default=0.0)  # Return on Ad Spend
    shipping_speed = Column(Integer, default=7)  # days
    cancel_rate = Column(Float, default=0.0)
    
    # AI Analysis
    score = Column(Integer, default=0)  # AI calculated score 0-100
    status = Column(Enum(ProductStatus), default=ProductStatus.HEALTHY)
    last_analyzed = Column(DateTime(timezone=True), nullable=True)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    user = relationship("User", back_populates="products")
    team = relationship("Team", back_populates="products")
    store = relationship("Store", back_populates="products")
    recommendations = relationship("Recommendation", back_populates="product")
    alerts = relationship("Alert", back_populates="product")
    ai_insights = relationship("AIInsight", back_populates="product")