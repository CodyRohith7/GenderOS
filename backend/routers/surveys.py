from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from .. import models, schemas, database
from datetime import datetime

router = APIRouter(
    prefix="/surveys",
    tags=["surveys"],
    responses={404: {"description": "Not found"}},
)

@router.post("/", response_model=schemas.SurveyResponse)
def submit_survey(response: schemas.SurveyResponseCreate, user_id: int, db: Session = Depends(database.get_db)):
    # Check if user exists
    user = db.query(models.User).filter(models.User.id == user_id).first()
    if not user:
         raise HTTPException(status_code=404, detail="User not found")

    db_survey = models.SurveyResponse(
        user_id=user_id,
        responses=response.responses,
        timestamp=datetime.utcnow()
    )
    db.add(db_survey)
    db.commit()
    db.refresh(db_survey)
    
    # Calculate Scores
    from ..logic import scoring
    indices = scoring.calculate_indices(response.responses)
    
    db_score = models.Score(
        user_id=user_id,
        unpaid_care_score=indices['unpaid_care_score'],
        norm_pressure_score=indices['norm_pressure_score'],
        safety_risk_score=indices['safety_risk_score'],
        opportunity_gap_score=indices['opportunity_gap_score'],
        derived_risk_tier=indices['derived_risk_tier'],
        timestamp=datetime.utcnow()
    )
    db.add(db_score)
    db.commit()
    
    return db_survey

@router.get("/", response_model=List[schemas.SurveyResponse])
def read_surveys(skip: int = 0, limit: int = 100, db: Session = Depends(database.get_db)):
    surveys = db.query(models.SurveyResponse).offset(skip).limit(limit).all()
    return surveys
