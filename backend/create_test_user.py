#!/usr/bin/env python3
"""
Script to create a test user for development purposes
"""

import asyncio
from sqlalchemy.orm import Session
from app.db.base import get_db
from app.services.auth_service import AuthService
from app.schemas.user import UserCreate
from app.models.user import UserRole

async def create_test_user():
    """Create a test user for development"""
    db = next(get_db())
    auth_service = AuthService(db)
    
    # Check if test user already exists
    existing_user = auth_service.get_user_by_email("test@example.com")
    if existing_user:
        print("Test user already exists!")
        print(f"Email: {existing_user.email}")
        print(f"Name: {existing_user.name}")
        print(f"Role: {existing_user.role}")
        return
    
    # Create test user
    user_data = UserCreate(
        email="test@example.com",
        name="Test User",
        password="password123",
        role=UserRole.OWNER,
        team_name="Test Team",
        plan="premium"
    )
    
    try:
        token_response = await auth_service.register_user(user_data)
        print("Test user created successfully!")
        print(f"Email: test@example.com")
        print(f"Password: password123")
        print(f"Name: {token_response.user.name}")
        print(f"Role: {token_response.user.role}")
        print(f"Access Token: {token_response.access_token}")
    except Exception as e:
        print(f"Error creating test user: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    asyncio.run(create_test_user())