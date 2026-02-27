from sqlalchemy import Boolean, Column, ForeignKey, Integer, String, Float, DateTime, JSON
from sqlalchemy.orm import relationship
from .database import Base
from datetime import datetime

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    is_active = Column(Boolean, default=True)
    
    # Demographics
    gender = Column(String)  # 'Male', 'Female', 'Non-binary', etc.
    age_range = Column(String)
    role = Column(String) # 'Student', 'Employee', etc.
    organization_id = Column(String, nullable=True) # For institutional grouping

    surveys = relationship("SurveyResponse", back_populates="user")
    scores = relationship("Score", back_populates="user")
    household_id = Column(String, nullable=True) # Link to household

class SurveyResponse(Base):
    __tablename__ = "survey_responses"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    timestamp = Column(DateTime, default=datetime.utcnow)
    responses = Column(JSON) # Store full JSON blob of answers

    user = relationship("User", back_populates="surveys")

class Score(Base):
    __tablename__ = "scores"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    timestamp = Column(DateTime, default=datetime.utcnow)
    
    # The 4 Indices
    unpaid_care_score = Column(Float)
    norm_pressure_score = Column(Float)
    safety_risk_score = Column(Float)
    opportunity_gap_score = Column(Float)
    
    derived_risk_tier = Column(String) # 'Low', 'Medium', 'High'

    user = relationship("User", back_populates="scores")

class Household(Base):
    __tablename__ = "households"
    
    id = Column(Integer, primary_key=True, index=True)
    link_code = Column(String, unique=True, index=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    # Logic to link multiple users would query users by household_id
