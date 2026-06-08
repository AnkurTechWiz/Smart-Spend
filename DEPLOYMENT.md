# SmartSpend Deployment Guide

This guide covers deploying SmartSpend to production environments.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Backend Deployment](#backend-deployment)
3. [Frontend Deployment](#frontend-deployment)
4. [Environment Configuration](#environment-configuration)
5. [Database Setup](#database-setup)
6. [Security Considerations](#security-considerations)
7. [Monitoring](#monitoring)

## Prerequisites

- Production server (Linux recommended)
- Domain name (optional but recommended)
- SSL certificate (for HTTPS)
- PostgreSQL database
- Python 3.8+
- Node.js 16+
- Nginx or Apache (for reverse proxy)

## Backend Deployment

### Option 1: Using Gunicorn (Recommended)

1. **Install Gunicorn:**
```bash
pip install gunicorn
```

2. **Create systemd service file:**
```bash
sudo nano /etc/systemd/system/smartspend.service
```

```ini
[Unit]
Description=SmartSpend FastAPI Application
After=network.target

[Service]
User=www-data
Group=www-data
WorkingDirectory=/var/www/smartspend/backend
Environment="PATH=/var/www/smartspend/backend/venv/bin"
ExecStart=/var/www/smartspend/backend/venv/bin/gunicorn -w 4 -k uvicorn.workers.UvicornWorker app.main:app --bind 0.0.0.0:8000

[Install]
WantedBy=multi-user.target
```

3. **Start the service:**
```bash
sudo systemctl start smartspend
sudo systemctl enable smartspend
```

### Option 2: Using Docker

1. **Create Dockerfile in backend directory:**
```dockerfile
FROM python:3.9-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

2. **Build and run:**
```bash
docker build -t smartspend-backend .
docker run -d -p 8000:8000 --env-file .env smartspend-backend
```

### Option 3: Using Cloud Platforms

#### Heroku
```bash
# Install Heroku CLI
heroku create smartspend-api
heroku addons:create heroku-postgresql:hobby-dev
git push heroku main
```

#### AWS Elastic Beanstalk
```bash
eb init -p python-3.9 smartspend-api
eb create smartspend-api-env
eb deploy
```

#### Google Cloud Run
```bash
gcloud run deploy smartspend-api \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

## Frontend Deployment

### Build for Production

1. **Update environment variables:**
```bash
# frontend/.env.production
VITE_API_URL=https://api.yourdomain.com
`