@echo off
@echo off
start cmd /k "pip install -r backend/requirements.txt && python -m backend.seed_data && uvicorn backend.main:app --reload"
start cmd /k "cd frontend && npm run dev"
echo GenderOS is starting...
