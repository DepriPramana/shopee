from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import Optional
from app.db.base import get_db
from app.schemas.team import TeamResponse, TeamCreate, TeamUpdate
from app.services.auth_service import AuthService
from app.services.team_service import TeamService

router = APIRouter()


@router.get("/me", response_model=Optional[TeamResponse])
async def get_my_team(
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Get current user's team with subscription information"""
    team_service = TeamService(db)
    team = await team_service.get_user_team(current_user.id)
    return team


@router.post("/", response_model=TeamResponse)
async def create_team(
    team_data: TeamCreate,
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new team"""
    team_service = TeamService(db)
    
    # Check if user already has a team
    existing_team = await team_service.get_user_team(current_user.id)
    if existing_team:
        raise HTTPException(
            status_code=400, 
            detail="User already belongs to a team"
        )
    
    team = await team_service.create_team(team_data, current_user.id)
    return team


@router.get("/{team_id}", response_model=TeamResponse)
async def get_team(
    team_id: int,
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Get team by ID"""
    team_service = TeamService(db)
    team = await team_service.get_team_by_id(team_id)
    if not team:
        raise HTTPException(status_code=404, detail="Team not found")
    
    # Check if user has access to this team
    user_team = await team_service.get_user_team(current_user.id)
    if not user_team or user_team.id != team_id:
        raise HTTPException(status_code=403, detail="Access denied")
    
    return team


@router.put("/{team_id}", response_model=TeamResponse)
async def update_team(
    team_id: int,
    team_update: TeamUpdate,
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Update team information"""
    team_service = TeamService(db)
    team = await team_service.update_team(team_id, team_update, current_user.id)
    return team


@router.delete("/{team_id}")
async def delete_team(
    team_id: int,
    current_user = Depends(AuthService.get_current_user),
    db: Session = Depends(get_db)
):
    """Delete team"""
    team_service = TeamService(db)
    success = await team_service.delete_team(team_id, current_user.id)
    if not success:
        raise HTTPException(status_code=404, detail="Team not found")
    return {"message": "Team deleted successfully"}