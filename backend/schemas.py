from typing import List, Optional, Dict, Any
from pydantic import BaseModel
from datetime import datetime

# User Schemas
class UserBase(BaseModel):
    username: str
    email: str
    gender: str
    age_range: str
    role: str
    organization_id: Optional[str] = None

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    is_active: bool
    household_id: Optional[str] = None

    class Config:
        orm_mode = True

# Survey Schemas
class SurveyResponseBase(BaseModel):
    responses: Dict[str, Any]

class SurveyResponseCreate(SurveyResponseBase):
    pass

class SurveyResponse(SurveyResponseBase):
    id: int
    user_id: int
    timestamp: datetime

    class Config:
        orm_mode = True

# Score Schemas
class ScoreBase(BaseModel):
    unpaid_care_score: float
    norm_pressure_score: float
    safety_risk_score: float
    opportunity_gap_score: float
    derived_risk_tier: str

class ScoreCreate(ScoreBase):
    pass

class Score(ScoreBase):
    id: int
    user_id: int
    timestamp: datetime

    class Config:
        orm_mode = True
