from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from .. import models, schemas, database
from ..logic import scoring

router = APIRouter(
    prefix="/scores",
    tags=["scores"],
    responses={404: {"description": "Not found"}},
)

@router.post("/compute", response_model=schemas.ScoreBase)
def compute_scores(response: schemas.SurveyResponseCreate):
    """
    Computes scores based on survey responses without saving to DB.
    Useful for real-time feedback or testing.
    """
    indices = scoring.calculate_indices(response.responses)
    return schemas.ScoreBase(**indices)

@router.get("/user/{user_id}", response_model=List[schemas.Score])
def read_user_scores(user_id: int, db: Session = Depends(database.get_db)):
    scores = db.query(models.Score).filter(models.Score.user_id == user_id).all()
    return scores
