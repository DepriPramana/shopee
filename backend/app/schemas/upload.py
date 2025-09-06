from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
from app.models.upload import UploadStatus


class UploadResponse(BaseModel):
    id: int
    filename: str
    status: UploadStatus
    progress: int
    total_products: int
    products_processed: int
    products_created: int
    products_updated: int
    errors: List[str]
    created_at: datetime

    class Config:
        from_attributes = True


class UploadProgress(BaseModel):
    upload_id: int
    status: UploadStatus
    progress: int
    message: str
    products_processed: int
    total_products: int
    errors: List[str]