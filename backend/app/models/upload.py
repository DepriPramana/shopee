from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Enum, Boolean, JSON
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.db.base import Base
import enum


class UploadStatus(str, enum.Enum):
    UPLOADING = "uploading"
    PROCESSING = "processing"
    ANALYZING = "analyzing"
    COMPLETED = "completed"
    ERROR = "error"


class UploadSession(Base):
    __tablename__ = "upload_sessions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    store_id = Column(Integer, ForeignKey("stores.id"), nullable=False)
    
    filename = Column(String, nullable=False)
    file_size = Column(Integer, nullable=False)
    file_type = Column(String, nullable=False)  # csv, xlsx
    
    status = Column(Enum(UploadStatus), default=UploadStatus.UPLOADING)
    progress = Column(Integer, default=0)  # 0-100
    
    # Processing results
    total_products = Column(Integer, default=0)
    products_processed = Column(Integer, default=0)
    products_created = Column(Integer, default=0)
    products_updated = Column(Integer, default=0)
    
    # Error tracking
    errors = Column(JSON, default=[])  # List of error messages
    
    # AI Analysis tracking
    ai_analysis_requested = Column(Boolean, default=True)
    ai_analysis_completed = Column(Boolean, default=False)
    ai_analysis_started_at = Column(DateTime(timezone=True), nullable=True)
    ai_analysis_completed_at = Column(DateTime(timezone=True), nullable=True)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    user = relationship("User", back_populates="upload_sessions")
    store = relationship("Store", back_populates="upload_sessions")
    ads_performance = relationship("AdsPerformance", back_populates="upload_session")