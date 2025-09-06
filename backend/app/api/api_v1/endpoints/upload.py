from fastapi import APIRouter, Depends, UploadFile, File, HTTPException, Form
from sqlalchemy.orm import Session
from app.db.base import get_db
from app.schemas.upload import UploadResponse
from app.services.auth_service import AuthService
from app.services.upload_service import UploadService

router = APIRouter()


@router.post("/")
async def upload_file(
    file: UploadFile = File(...),
    store_id: int = Form(...),
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Upload and process product data file"""
    upload_service = UploadService(db)
    return await upload_service.upload_file(file, current_user.id, store_id)


@router.post("/ads-performance")
async def upload_ads_performance_file(
    file: UploadFile = File(...),
    store_id: int = Form(...),
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Upload and process advertising performance data file"""
    upload_service = UploadService(db)
    return await upload_service.upload_ads_performance_file(file, current_user.id, store_id)


@router.get("/history")
async def get_upload_history(
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Get user's upload history"""
    upload_service = UploadService(db)
    return await upload_service.get_upload_sessions(current_user.id)