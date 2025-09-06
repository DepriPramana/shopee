from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from datetime import datetime
from app.models.team import SubscriptionPlan
from app.schemas.user import UserResponse


class TeamBase(BaseModel):
    name: str
    plan: SubscriptionPlan = SubscriptionPlan.LITE


class TeamCreate(TeamBase):
    pass


class TeamUpdate(BaseModel):
    name: Optional[str] = None
    settings: Optional[Dict[str, Any]] = None


class TeamMemberResponse(BaseModel):
    id: int
    role: str
    joined_at: datetime
    is_active: bool
    user: UserResponse

    class Config:
        from_attributes = True


class SubscriptionResponse(BaseModel):
    id: int
    plan: SubscriptionPlan
    status: str
    current_period_start: datetime
    current_period_end: datetime
    products_analyzed: int
    products_limit: int

    class Config:
        from_attributes = True


class TeamResponse(TeamBase):
    id: int
    owner_id: int
    created_at: datetime
    settings: Dict[str, Any]
    members: List[TeamMemberResponse]
    subscription: Optional[SubscriptionResponse] = None

    class Config:
        from_attributes = True