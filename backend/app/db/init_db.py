from sqlalchemy.orm import Session
from app.db.base import engine, Base
from app.models.user import User
from app.models.team import Team
from app.models.team import TeamMember, Subscription
from app.models.product import Product
from app.models.recommendation import Recommendation
from app.models.alert import Alert
from app.models.notification import Notification
from app.models.upload import UploadSession
from app.models.ai_insight import AIInsight


async def init_db() -> None:
    """Initialize database tables"""
    Base.metadata.create_all(bind=engine)
    print("Database tables created successfully!")