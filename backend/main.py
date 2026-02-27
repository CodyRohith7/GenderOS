from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine, Base
from . import models
from .routers import users, surveys, scoring, analytics

# Create tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="GenderOS API",
    description="API for GenderOS - The AI-powered operating system for rewriting gender arrangements.",
    version="1.0.0"
)

app.include_router(users.router)
app.include_router(surveys.router)
app.include_router(scoring.router)
app.include_router(analytics.router)

# CORS Configuration
origins = [
    "http://localhost:3000",
    "http://localhost:8000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Welcome to GenderOS API", "status": "active"}

@app.get("/health")
async def health_check():
    return {"status": "ok"}
