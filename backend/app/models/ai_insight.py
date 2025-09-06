from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, Float, JSON
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.db.base import Base


class AIInsight(Base):
    __tablename__ = "ai_insights"

    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(Integer, ForeignKey("products.id"), nullable=False)
    
    # GPT-5 Analysis Results
    gpt_analysis = Column(JSON, nullable=True)  # Full GPT response
    summary = Column(Text, nullable=True)  # Human readable summary
    
    # Scoring breakdown
    ctr_score = Column(Float, default=0.0)
    conversion_score = Column(Float, default=0.0)
    rating_score = Column(Float, default=0.0)
    roas_score = Column(Float, default=0.0)
    shipping_score = Column(Float, default=0.0)
    cancel_rate_score = Column(Float, default=0.0)
    overall_score = Column(Float, default=0.0)
    
    # Predictions
    predicted_sales_7d = Column(Float, nullable=True)
    predicted_sales_30d = Column(Float, nullable=True)
    predicted_stock_depletion = Column(Integer, nullable=True)  # days
    
    # Market insights
    market_position = Column(String, nullable=True)  # leader, follower, niche
    competitive_advantage = Column(Text, nullable=True)
    improvement_areas = Column(JSON, default=[])  # List of areas to improve
    
    # Confidence levels
    analysis_confidence = Column(Float, default=0.0)  # 0-1
    prediction_confidence = Column(Float, default=0.0)  # 0-1
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    product = relationship("Product", back_populates="ai_insights")