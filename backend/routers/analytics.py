from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List, Dict, Any
from .. import models, schemas, database

router = APIRouter(
    prefix="/analytics",
    tags=["analytics"],
    responses={404: {"description": "Not found"}},
)

@router.get("/community/metrics")
def get_community_metrics(organization_id: str = None, db: Session = Depends(database.get_db)):
    """
    Returns aggregated metrics for the dashboard.
    Can filter by organization_id if provided.
    """
    query = db.query(models.Score).join(models.User)
    
    if organization_id:
        query = query.filter(models.User.organization_id == organization_id)
        
    # Average Unpaid Care by Gender
    care_stats = db.query(
        models.User.gender, 
        func.avg(models.Score.unpaid_care_score).label('avg_care')
    ).join(models.Score).group_by(models.User.gender).all()
    
    # Risk Distribution
    risk_stats = db.query(
        models.Score.derived_risk_tier, 
        func.count(models.Score.id).label('count')
    ).group_by(models.Score.derived_risk_tier).all()
    
    # Opportunity Gap by Gender
    opp_stats = db.query(
        models.User.gender,
        func.avg(models.Score.opportunity_gap_score).label('avg_opp')
    ).join(models.Score).group_by(models.User.gender).all()

    return {
        "unpaid_care_by_gender": [{"gender": s[0], "score": round(s[1], 1)} for s in care_stats],
        "risk_distribution": [{"tier": s[0], "count": s[1]} for s in risk_stats],
        "opportunity_gap_by_gender": [{"gender": s[0], "score": round(s[1], 1)} for s in opp_stats]
    }

@router.get("/community/heatmap")
def get_heatmap_data(db: Session = Depends(database.get_db)):
    """
    Mock endpoint for heatmap data. 
    In reality, this would group by location/zone if that data existed.
    """
    # Returning dummy data for the visualization
    return [
        {"zone": "Dorm A", "risk_level": "High", "avg_pressure": 75},
        {"zone": "Dorm B", "risk_level": "Low", "avg_pressure": 40},
        {"zone": "Library", "risk_level": "Medium", "avg_pressure": 60},
        {"zone": "Cafeteria", "risk_level": "Low", "avg_pressure": 45},
    ]
