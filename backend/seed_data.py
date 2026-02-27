from backend.database import SessionLocal, engine
from backend import models
from datetime import datetime
import random

models.Base.metadata.create_all(bind=engine)

db = SessionLocal()

def seed():
    print("Seeding data...")
    
    # Create Admin User
    if not db.query(models.User).filter_by(email="admin@genderos.ai").first():
        admin = models.User(
            username="admin",
            email="admin@genderos.ai",
            hashed_password="admin",
            gender="Non-binary",
            age_range="25-34",
            role="Admin",
            organization_id="univ_1"
        )
        db.add(admin)
    
    # Create Mock Users & Scores
    genders = ['Female', 'Male', 'Non-binary']
    
    for i in range(50):
        gender = random.choice(genders)
        user = models.User(
            username=f"user_{i}",
            email=f"user_{i}@example.com",
            hashed_password="password",
            gender=gender,
            age_range="18-24",
            role="Student",
            organization_id="univ_1"
        )
        if not db.query(models.User).filter_by(email=f"user_{i}@example.com").first():
            db.add(user)
            db.commit() # Commit to get ID
            
            # Mock Scores
            # Women: Higher unpaid care, higher safety risk
            # Men: Higher norm pressure
            
            care_score = random.uniform(50, 90) if gender == 'Female' else random.uniform(10, 40)
            norm_score = random.uniform(20, 50) if gender == 'Female' else random.uniform(60, 90)
            safety_score = random.uniform(20, 80) if gender == 'Female' else random.uniform(0, 20)
            risk_tier = "High" if safety_score > 60 else "Medium" if safety_score > 30 else "Low"
            
            score = models.Score(
                user_id=user.id,
                unpaid_care_score=care_score,
                norm_pressure_score=norm_score,
                safety_risk_score=safety_score,
                opportunity_gap_score=random.uniform(10, 60),
                derived_risk_tier=risk_tier,
                timestamp=datetime.utcnow()
            )
            db.add(score)
        
    db.commit()
    print("Seeding complete.")

if __name__ == "__main__":
    seed()
