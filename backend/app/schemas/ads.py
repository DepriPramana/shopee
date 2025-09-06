from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from datetime import datetime


class AdsPerformanceResponse(BaseModel):
    id: int
    ad_name: str
    ad_order: int
    status: str
    ad_type: str
    impressions: int
    clicks: int
    click_rate: float
    conversions: int
    conversion_rate: float
    ad_cost: float
    sales_revenue: float
    ad_effectiveness: Optional[float] = None  # ROAS
    acos: Optional[float] = None
    product_code: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True


class AdsOverviewResponse(BaseModel):
    total_ads: int
    active_ads: int
    total_impressions: int
    total_clicks: int
    total_conversions: int
    total_spend: float
    total_revenue: float
    average_ctr: float
    average_conversion_rate: float
    average_roas: float
    average_acos: float


class AdsRecommendationResponse(BaseModel):
    id: str
    ad_id: int
    type: str
    title: str
    description: str
    priority: str


class AdsAnalyticsResponse(BaseModel):
    overview: AdsOverviewResponse
    top_performing_ads: List[AdsPerformanceResponse]
    underperforming_ads: List[AdsPerformanceResponse]
    recommendations: List[Dict[str, Any]]