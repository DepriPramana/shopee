# Sellora Backend API

All in One Seller Operation Platform - FastAPI Backend

## Features

- **FastAPI** with automatic OpenAPI documentation
- **PostgreSQL** database with SQLAlchemy ORM
- **JWT Authentication** with role-based access control
- **File Upload & Processing** for CSV/XLSX files
- **AI Integration** with OpenAI GPT-5
- **Background Tasks** with Celery and Redis
- **Email Notifications** system
- **Database Migrations** with Alembic
- **Multi-tenant Architecture** with team support

## Quick Start

### 1. Install Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Environment Setup

```bash
cp .env.example .env
# Edit .env with your configuration
```

### 3. Database Setup

```bash
# Create database
createdb sellora_db

# Run migrations
alembic upgrade head
```

### 4. Start Services

```bash
# Start Redis (for Celery)
redis-server

# Start Celery worker (in separate terminal)
celery -A app.celery_app worker --loglevel=info

# Start FastAPI server
python run.py
```

### 5. Access API

- **API Documentation**: http://localhost:8000/docs
- **Health Check**: http://localhost:8000/health

## Project Structure

```
backend/
├── app/
│   ├── api/                 # API routes
│   │   └── api_v1/
│   │       ├── api.py       # Main API router
│   │       └── endpoints/   # Individual endpoint files
│   ├── core/                # Core functionality
│   │   ├── config.py        # Settings and configuration
│   │   └── security.py      # JWT and password handling
│   ├── db/                  # Database setup
│   │   ├── base.py          # Database connection
│   │   └── init_db.py       # Database initialization
│   ├── models/              # SQLAlchemy models
│   ├── schemas/             # Pydantic schemas
│   ├── services/            # Business logic
│   ├── tasks/               # Celery background tasks
│   ├── utils/               # Utility functions
│   ├── celery_app.py        # Celery configuration
│   └── main.py              # FastAPI application
├── alembic/                 # Database migrations
├── requirements.txt         # Python dependencies
├── .env.example            # Environment variables template
└── run.py                  # Application runner
```

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/refresh` - Refresh token

### Users
- `GET /api/v1/users/me` - Get current user
- `PUT /api/v1/users/me` - Update current user

### Teams
- `GET /api/v1/teams/` - Get user's team
- `POST /api/v1/teams/` - Create team
- `PUT /api/v1/teams/{team_id}` - Update team

### Products
- `GET /api/v1/products/` - Get products
- `POST /api/v1/products/` - Create product
- `GET /api/v1/products/{product_id}` - Get specific product
- `PUT /api/v1/products/{product_id}` - Update product

### File Upload
- `POST /api/v1/upload/` - Upload and process file
- `GET /api/v1/upload/history` - Get upload history

### AI Analysis
- `POST /api/v1/ai/analyze/{product_id}` - Analyze product
- `GET /api/v1/ai/recommendations` - Get recommendations
- `POST /api/v1/ai/batch-analyze` - Batch analyze products

### Notifications
- `GET /api/v1/notifications/` - Get notifications
- `PUT /api/v1/notifications/{id}/read` - Mark as read
- `PUT /api/v1/notifications/mark-all-read` - Mark all as read

## Subscription Tiers

- **Lite**: 10 products/day analysis
- **Intermediate**: 50 products/day analysis  
- **Advanced**: 100 products/day analysis

## Development

### Database Migrations

```bash
# Create new migration
alembic revision --autogenerate -m "Description"

# Apply migrations
alembic upgrade head

# Rollback migration
alembic downgrade -1
```

### Background Tasks

```bash
# Start Celery worker
celery -A app.celery_app worker --loglevel=info

# Start Celery beat (for scheduled tasks)
celery -A app.celery_app beat --loglevel=info
```

### Testing

```bash
# Run tests
pytest

# Run with coverage
pytest --cov=app
```

## Deployment

The API is designed to be deployed on platforms like:
- **Railway** (recommended)
- **Render**
- **Heroku**
- **AWS/GCP/Azure**

Make sure to set up:
1. PostgreSQL database
2. Redis instance
3. Environment variables
4. Celery worker processes