from typing import List, Optional
from sqlalchemy.orm import Session, joinedload
from fastapi import HTTPException, status

from app.models.team import Team, TeamMember, Subscription
from app.models.user import User
from app.schemas.team import TeamCreate, TeamUpdate


class TeamService:
    def __init__(self, db: Session):
        self.db = db

    async def get_user_team(self, user_id: int) -> Optional[Team]:
        """Get user's team with subscription information"""
        # First check if user owns a team
        team = self.db.query(Team).options(
            joinedload(Team.subscription),
            joinedload(Team.members).joinedload(TeamMember.user),
            joinedload(Team.owner)
        ).filter(Team.owner_id == user_id).first()
        
        if team:
            return team
            
        # If not owner, check if user is a member of any team
        team_member = self.db.query(TeamMember).options(
            joinedload(TeamMember.team).joinedload(Team.subscription),
            joinedload(TeamMember.team).joinedload(Team.members).joinedload(TeamMember.user),
            joinedload(TeamMember.team).joinedload(Team.owner)
        ).filter(TeamMember.user_id == user_id, TeamMember.is_active == True).first()
        
        if team_member:
            return team_member.team
            
        return None

    async def create_team(self, team_data: TeamCreate, owner_id: int) -> Team:
        """Create a new team with default subscription"""
        from datetime import datetime, timedelta
        from app.models.team import SubscriptionPlan, SubscriptionStatus
        
        # Create team
        team = Team(
            name=team_data.name,
            plan=team_data.plan,
            owner_id=owner_id
        )
        self.db.add(team)
        self.db.flush()  # Get team ID
        
        # Create default subscription
        products_limits = {
            SubscriptionPlan.LITE: 10,
            SubscriptionPlan.INTERMEDIATE: 50,
            SubscriptionPlan.ADVANCED: 100
        }
        
        subscription = Subscription(
            team_id=team.id,
            plan=team_data.plan,
            status=SubscriptionStatus.ACTIVE,
            current_period_start=datetime.utcnow(),
            current_period_end=datetime.utcnow() + timedelta(days=30),
            products_analyzed=0,
            products_limit=products_limits[team_data.plan]
        )
        self.db.add(subscription)
        
        # Add owner as team member
        team_member = TeamMember(
            team_id=team.id,
            user_id=owner_id,
            role="owner"
        )
        self.db.add(team_member)
        
        self.db.commit()
        self.db.refresh(team)
        return team

    async def get_team_by_id(self, team_id: int) -> Optional[Team]:
        """Get team by ID with all related data"""
        return self.db.query(Team).options(
            joinedload(Team.subscription),
            joinedload(Team.members).joinedload(TeamMember.user),
            joinedload(Team.owner)
        ).filter(Team.id == team_id).first()

    async def update_team(self, team_id: int, team_update: TeamUpdate, user_id: int) -> Team:
        """Update team information"""
        team = await self.get_team_by_id(team_id)
        if not team:
            raise HTTPException(status_code=404, detail="Team not found")
            
        # Check if user has permission to update team
        if team.owner_id != user_id:
            team_member = self.db.query(TeamMember).filter(
                TeamMember.team_id == team_id,
                TeamMember.user_id == user_id,
                TeamMember.role.in_(["owner", "admin"]),
                TeamMember.is_active == True
            ).first()
            if not team_member:
                raise HTTPException(status_code=403, detail="Not authorized to update team")
        
        # Update team fields
        if team_update.name is not None:
            team.name = team_update.name
        if team_update.settings is not None:
            team.settings = team_update.settings
            
        self.db.commit()
        self.db.refresh(team)
        return team

    async def delete_team(self, team_id: int, user_id: int) -> bool:
        """Delete team - only owner can delete"""
        team = await self.get_team_by_id(team_id)
        if not team:
            raise HTTPException(status_code=404, detail="Team not found")
            
        if team.owner_id != user_id:
            raise HTTPException(status_code=403, detail="Only team owner can delete team")
            
        self.db.delete(team)
        self.db.commit()
        return True