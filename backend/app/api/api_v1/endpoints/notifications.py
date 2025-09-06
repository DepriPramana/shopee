from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.base import get_db
from app.schemas.notification import NotificationResponse
from app.services.auth_service import AuthService
from app.services.notification_service import NotificationService

router = APIRouter()


@router.get("/", response_model=List[NotificationResponse])
async def get_notifications(
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Get user notifications"""
    notification_service = NotificationService(db)
    return await notification_service.get_user_notifications(current_user.id)


@router.put("/{notification_id}/read")
async def mark_notification_read(
    notification_id: int,
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Mark notification as read"""
    notification_service = NotificationService(db)
    return await notification_service.mark_as_read(notification_id, current_user.id)


@router.put("/mark-all-read")
async def mark_all_notifications_read(
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Mark all notifications as read"""
    notification_service = NotificationService(db)
    return await notification_service.mark_all_as_read(current_user.id)