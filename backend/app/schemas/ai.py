from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from datetime import datetime


class AIAnalysisResponse(BaseModel):
    product_id: int
    overall_score: float
    summary: str
    gpt_analysis: Dict[str, Any]
    predictions: Dict[str, Any]
    recommendations: List[str]
    confidence: float
    analyzed_at: datetime

    class Config:
        from_attributes = True


class RecommendationResponse(BaseModel):
    id: int
    product_id: int
    type: str
    priority: str
    title: str
    description: str
    impact: str
    estimated_impact: int
    is_completed: bool
    created_at: datetime

    class Config:
        from_attributes = True