from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.base import get_db
from app.schemas.ai import AIAnalysisResponse, RecommendationResponse
from app.services.auth_service import AuthService
from app.services.ai_service import AIService

router = APIRouter()


@router.post("/analyze/{product_id}", response_model=AIAnalysisResponse)
async def analyze_product(
    product_id: int,
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Analyze product with AI"""
    ai_service = AIService(db)
    return await ai_service.analyze_product(product_id, current_user.id)


@router.get("/recommendations", response_model=list[RecommendationResponse])
async def get_recommendations(
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Get AI recommendations for user's products"""
    ai_service = AIService(db)
    return await ai_service.get_user_recommendations(current_user.id)


@router.post("/batch-analyze")
async def batch_analyze_products(
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Trigger batch AI analysis for all user products"""
    ai_service = AIService(db)
    return await ai_service.batch_analyze_products(current_user.id)