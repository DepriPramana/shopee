from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func, desc
from typing import List, Optional
from app.db.base import get_db
from app.services.auth_service import AuthService
from app.models.ads_performance import AdsPerformance, AdStatus, AdType
from app.schemas.ads import AdsPerformanceResponse, AdsOverviewResponse, AdsAnalyticsResponse

router = APIRouter()


@router.get("/performance", response_model=List[AdsPerformanceResponse])
async def get_ads_performance(
    store_id: Optional[int] = None,
    limit: int = 100,
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Get ads performance data for the current user"""
    query = db.query(AdsPerformance).filter(
        AdsPerformance.user_id == current_user.id
    )
    
    if store_id:
        query = query.filter(AdsPerformance.store_id == store_id)
    
    ads_data = query.order_by(desc(AdsPerformance.created_at)).limit(limit).all()
    
    return [
        AdsPerformanceResponse(
            id=ad.id,
            ad_name=ad.ad_name,
            ad_order=ad.ad_order,
            status=ad.status.value,
            ad_type=ad.ad_type.value,
            impressions=ad.impressions,
            clicks=ad.clicks,
            click_rate=ad.click_rate,
            conversions=ad.conversions,
            conversion_rate=ad.conversion_rate,
            ad_cost=ad.ad_cost,
            sales_revenue=ad.sales_revenue,
            ad_effectiveness=ad.ad_effectiveness,
            acos=ad.acos,
            product_code=ad.product_code,
            created_at=ad.created_at
        )
        for ad in ads_data
    ]


@router.get("/overview", response_model=AdsOverviewResponse)
async def get_ads_overview(
    store_id: Optional[int] = None,
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Get ads performance overview and analytics"""
    query = db.query(AdsPerformance).filter(
        AdsPerformance.user_id == current_user.id
    )
    
    if store_id:
        query = query.filter(AdsPerformance.store_id == store_id)
    
    ads_data = query.all()
    
    if not ads_data:
        return AdsOverviewResponse(
            total_ads=0,
            active_ads=0,
            total_impressions=0,
            total_clicks=0,
            total_conversions=0,
            total_spend=0.0,
            total_revenue=0.0,
            average_ctr=0.0,
            average_conversion_rate=0.0,
            average_roas=0.0,
            average_acos=0.0
        )
    
    # Calculate aggregated metrics
    total_ads = len(ads_data)
    active_ads = len([ad for ad in ads_data if ad.status == AdStatus.ACTIVE])
    total_impressions = sum(ad.impressions for ad in ads_data)
    total_clicks = sum(ad.clicks for ad in ads_data)
    total_conversions = sum(ad.conversions for ad in ads_data)
    total_spend = sum(ad.ad_cost for ad in ads_data)
    total_revenue = sum(ad.sales_revenue for ad in ads_data)
    
    # Calculate averages
    average_ctr = (total_clicks / total_impressions * 100) if total_impressions > 0 else 0.0
    average_conversion_rate = (total_conversions / total_clicks * 100) if total_clicks > 0 else 0.0
    average_roas = (total_revenue / total_spend) if total_spend > 0 else 0.0
    average_acos = (total_spend / total_revenue * 100) if total_revenue > 0 else 0.0
    
    return AdsOverviewResponse(
        total_ads=total_ads,
        active_ads=active_ads,
        total_impressions=total_impressions,
        total_clicks=total_clicks,
        total_conversions=total_conversions,
        total_spend=total_spend,
        total_revenue=total_revenue,
        average_ctr=round(average_ctr, 2),
        average_conversion_rate=round(average_conversion_rate, 2),
        average_roas=round(average_roas, 2),
        average_acos=round(average_acos, 2)
    )


@router.get("/analytics", response_model=AdsAnalyticsResponse)
async def get_ads_analytics(
    store_id: Optional[int] = None,
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Get detailed ads analytics for dashboard display"""
    query = db.query(AdsPerformance).filter(
        AdsPerformance.user_id == current_user.id
    )
    
    if store_id:
        query = query.filter(AdsPerformance.store_id == store_id)
    
    ads_data = query.order_by(desc(AdsPerformance.ad_effectiveness)).all()
    
    if not ads_data:
        return AdsAnalyticsResponse(
            overview=AdsOverviewResponse(
                total_ads=0,
                active_ads=0,
                total_impressions=0,
                total_clicks=0,
                total_conversions=0,
                total_spend=0.0,
                total_revenue=0.0,
                average_ctr=0.0,
                average_conversion_rate=0.0,
                average_roas=0.0,
                average_acos=0.0
            ),
            top_performing_ads=[],
            underperforming_ads=[],
            recommendations=[]
        )
    
    # Get overview data
    overview = await get_ads_overview(store_id, current_user, db)
    
    # Get top performing ads (top 5 by ROAS)
    top_performing = sorted(ads_data, key=lambda x: x.ad_effectiveness or 0, reverse=True)[:5]
    
    # Get underperforming ads (bottom 5 by ROAS, but only if ROAS < 2.0)
    underperforming = [ad for ad in ads_data if (ad.ad_effectiveness or 0) < 2.0]
    underperforming = sorted(underperforming, key=lambda x: x.ad_effectiveness or 0)[:5]
    
    # Generate basic recommendations
    recommendations = []
    for ad in underperforming:
        if ad.ad_effectiveness and ad.ad_effectiveness < 1.0:
            recommendations.append({
                "id": f"rec_{ad.id}",
                "ad_id": ad.id,
                "type": "pause-ads",
                "title": f"Pertimbangkan pause iklan '{ad.ad_name[:30]}...'",
                "description": f"ROAS rendah ({ad.ad_effectiveness:.1f}x), pertimbangkan untuk pause atau optimasi",
                "priority": "high" if ad.ad_effectiveness < 0.5 else "medium"
            })
        elif ad.acos and ad.acos > 50:
            recommendations.append({
                "id": f"rec_{ad.id}",
                "ad_id": ad.id,
                "type": "optimize-listing",
                "title": f"Optimasi iklan '{ad.ad_name[:30]}...'",
                "description": f"ACOS tinggi ({ad.acos:.1f}%), perlu optimasi targeting atau bid",
                "priority": "medium"
            })
    
    return AdsAnalyticsResponse(
        overview=overview,
        top_performing_ads=[
            AdsPerformanceResponse(
                id=ad.id,
                ad_name=ad.ad_name,
                ad_order=ad.ad_order,
                status=ad.status.value,
                ad_type=ad.ad_type.value,
                impressions=ad.impressions,
                clicks=ad.clicks,
                click_rate=ad.click_rate,
                conversions=ad.conversions,
                conversion_rate=ad.conversion_rate,
                ad_cost=ad.ad_cost,
                sales_revenue=ad.sales_revenue,
                ad_effectiveness=ad.ad_effectiveness,
                acos=ad.acos,
                product_code=ad.product_code,
                created_at=ad.created_at
            )
            for ad in top_performing
        ],
        underperforming_ads=[
            AdsPerformanceResponse(
                id=ad.id,
                ad_name=ad.ad_name,
                ad_order=ad.ad_order,
                status=ad.status.value,
                ad_type=ad.ad_type.value,
                impressions=ad.impressions,
                clicks=ad.clicks,
                click_rate=ad.click_rate,
                conversions=ad.conversions,
                conversion_rate=ad.conversion_rate,
                ad_cost=ad.ad_cost,
                sales_revenue=ad.sales_revenue,
                ad_effectiveness=ad.ad_effectiveness,
                acos=ad.acos,
                product_code=ad.product_code,
                created_at=ad.created_at
            )
            for ad in underperforming
        ],
        recommendations=recommendations
    )