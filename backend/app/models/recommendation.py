from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, Enum, Boolean
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.db.base import Base
import enum


class RecommendationType(str, enum.Enum):
    PRICE = "price"
    TITLE = "title"
    DESCRIPTION = "description"
    ADS = "ads"
    STOCK = "stock"
    PROMOTION = "promotion"


class RecommendationPriority(str, enum.Enum):
    HIGH = "high"
    MEDIUM = "medium"
    LOW = "low"


class Recommendation(Base):
    __tablename__ = "recommendations"

    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(Integer, ForeignKey("products.id"), nullable=False)
    type = Column(Enum(RecommendationType), nullable=False)
    priority = Column(Enum(RecommendationPriority), nullable=False)
    
    title = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    impact = Column(String, nullable=False)
    estimated_impact = Column(Integer, nullable=False)  # percentage
    
    is_completed = Column(Boolean, default=False)
    completed_at = Column(DateTime(timezone=True), nullable=True)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    product = relationship("Product", back_populates="recommendations")