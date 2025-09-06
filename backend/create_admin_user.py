#!/usr/bin/env python3
"""
Script to create the Sellora Admin user
"""

import asyncio
from sqlalchemy.orm import Session
from app.db.base import get_db
from app.services.auth_service import AuthService
from app.schemas.user import UserCreate
from app.models.user import UserRole

async def create_admin_user():
    """Create the Sellora Admin user"""
    db = next(get_db())
    auth_service = AuthService(db)
    
    # Check if admin user already exists
    existing_user = auth_service.get_user_by_email("sellora@gmail.com")
    if existing_user:
        print("Sellora Admin user already exists!")
        print(f"Email: {existing_user.email}")
        print(f"Name: {existing_user.name}")
        print(f"Role: {existing_user.role}")
        return
    
    # Create admin user
    user_data = UserCreate(
        email="sellora@gmail.com",
        name="Sellora Admin",
        password="admin123",  # Default password - should be changed
        role=UserRole.ADMIN,
        team_name="Sellora Team",
        plan="advanced"
    )
    
    try:
        token_response = await auth_service.register_user(user_data)
        print("Sellora Admin user created successfully!")
        print(f"Email: sellora@gmail.com")
        print(f"Password: admin123")
        print(f"Name: {token_response.user.name}")
        print(f"Role: {token_response.user.role}")
        print(f"Access Token: {token_response.access_token}")
        print("\nIMPORTANT: Please change the default password after first login!")
    except Exception as e:
        print(f"Error creating admin user: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    asyncio.run(create_admin_user())