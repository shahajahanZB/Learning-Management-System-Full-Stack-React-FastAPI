from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
import os
import dotenv

from database import get_db, engine
from models import Base, Student, Admission, Fee, HostelRoom, Examination, Staff, AIInsight
from ai_service import GroqAIService
from auth import get_current_user, create_access_token

# Load environment variables from .env file
dotenv.load_dotenv()

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Smart College ERP", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Configure for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize AI Service
ai_service = GroqAIService()

# Pydantic models
class StudentCreate(BaseModel):
    name: str
    email: str
    phone: str
    course: str
    semester: int

class AdmissionCreate(BaseModel):
    student_id: int
    application_date: datetime
    status: str = "pending"

class FeeCreate(BaseModel):
    student_id: int
    amount: float
    fee_type: str
    due_date: datetime

class HostelAllocationCreate(BaseModel):
    student_id: int
    room_type: str
    preferences: Optional[str] = None

class LoginRequest(BaseModel):
    username: str
    password: str

class ChatRequest(BaseModel):
    query: str

# Authentication endpoints
@app.post("/auth/login")
async def login(login_data: LoginRequest):
    # Simple authentication - replace with real logic
    print(f"Login attempt: username='{login_data.username}', password='{login_data.password}'")
    if login_data.username == "admin" and login_data.password == "admin123":
        print("Login successful.")
        token = create_access_token(data={"sub": login_data.username})
        return {"access_token": token, "token_type": "bearer"}
    else:
        print("Login failed.")
        raise HTTPException(status_code=401, detail="Invalid credentials")

# Student Management
@app.post("/students/", response_model=dict)
async def create_student(student: StudentCreate, db: Session = Depends(get_db)):
    db_student = Student(**student.dict())
    db.add(db_student)
    db.commit()
    db.refresh(db_student)
    
    # AI Insight Generation
    insight = ai_service.generate_student_insight(student.dict())
    
    return {
        "student": {
            "id": db_student.id,
            "name": db_student.name,
            "email": db_student.email,
            "phone": db_student.phone,
            "course": db_student.course,
            "semester": db_student.semester
        },
        "ai_insight": insight
    }

@app.get("/students/", response_model=List[dict])
async def get_students(db: Session = Depends(get_db)):
    students = db.query(Student).all()
    return [{"id": s.id, "name": s.name, "email": s.email, "course": s.course, "semester": s.semester} for s in students]

@app.get("/students/{student_id}")
async def get_student(student_id: int, db: Session = Depends(get_db)):
    student = db.query(Student).filter(Student.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    
    # Generate AI recommendations
    recommendations = ai_service.get_student_recommendations(student_id, db)
    
    return {
        "student": {
            "id": student.id,
            "name": student.name,
            "email": student.email,
            "phone": student.phone,
            "course": student.course,
            "semester": student.semester
        },
        "recommendations": recommendations
    }

# Admission Management with AI
@app.post("/admissions/")
async def create_admission(admission: AdmissionCreate, db: Session = Depends(get_db)):
    # AI-powered admission scoring
    score = ai_service.evaluate_admission(admission.student_id, db)
    
    db_admission = Admission(**admission.dict(), ai_score=score)
    db.add(db_admission)
    db.commit()
    
    return {
        "admission": {
            "id": db_admission.id,
            "student_id": db_admission.student_id,
            "application_date": db_admission.application_date,
            "status": db_admission.status,
            "ai_score": db_admission.ai_score
        },
        "ai_score": score
    }

@app.get("/admissions/")
async def get_admissions(db: Session = Depends(get_db)):
    admissions = db.query(Admission).all()
    return [
        {
            "id": a.id,
            "student_id": a.student_id,
            "application_date": a.application_date,
            "status": a.status,
            "ai_score": a.ai_score
        } for a in admissions
    ]

@app.get("/admissions/analytics")
async def admission_analytics(db: Session = Depends(get_db)):
    admissions = db.query(Admission).all()
    analytics = ai_service.analyze_admission_trends(admissions)
    return analytics

# Fee Management with Smart Predictions
@app.post("/fees/")
async def create_fee(fee: FeeCreate, db: Session = Depends(get_db)):
    db_fee = Fee(**fee.dict())
    db.add(db_fee)
    db.commit()
    
    # Predict payment behavior
    prediction = ai_service.predict_payment_behavior(fee.student_id, fee.amount)
    
    return {
        "fee": {
            "id": db_fee.id,
            "student_id": db_fee.student_id,
            "amount": db_fee.amount,
            "fee_type": db_fee.fee_type,
            "due_date": db_fee.due_date,
            "status": db_fee.status
        },
        "payment_prediction": prediction
    }

@app.get("/fees/")
async def get_fees(db: Session = Depends(get_db)):
    fees = db.query(Fee).all()
    return [
        {
            "id": f.id,
            "student_id": f.student_id,
            "amount": f.amount,
            "fee_type": f.fee_type,
            "due_date": f.due_date,
            "status": f.status
        } for f in fees
    ]

@app.get("/fees/defaulter-prediction")
async def predict_defaulters(db: Session = Depends(get_db)):
    students = db.query(Student).all()
    predictions = ai_service.predict_fee_defaulters(students)
    return predictions

# Smart Hostel Management
@app.post("/hostel/allocate")
async def allocate_hostel_room(allocation: HostelAllocationCreate, db: Session = Depends(get_db)):
    # AI-powered room allocation
    optimal_room = ai_service.optimize_room_allocation(
        allocation.student_id, 
        allocation.room_type, 
        allocation.preferences, 
        db
    )
    
    if not optimal_room:
        raise HTTPException(status_code=400, detail="No suitable room available")
    
    return {"allocation": optimal_room}

@app.get("/hostel/rooms")
async def get_hostel_rooms(db: Session = Depends(get_db)):
    rooms = db.query(HostelRoom).all()
    return [
        {
            "id": r.id,
            "room_number": r.room_number,
            "room_type": r.room_type,
            "capacity": r.capacity,
            "occupied_by": r.occupied_by,
            "floor": r.floor,
            "building": r.building
        } for r in rooms
    ]

@app.get("/hostel/occupancy-analytics")
async def hostel_analytics(db: Session = Depends(get_db)):
    rooms = db.query(HostelRoom).all()
    analytics = ai_service.analyze_hostel_occupancy(rooms)
    return analytics

# Examination Management
@app.post("/exams/schedule")
async def schedule_exam(exam_data: dict, db: Session = Depends(get_db)):
    # AI-powered exam scheduling
    optimal_schedule = ai_service.optimize_exam_schedule(exam_data, db)
    
    for exam in optimal_schedule:
        db_exam = Examination(
            subject=exam.get("subject"),
            exam_date=datetime.fromisoformat(exam.get("exam_date")),
            room=exam.get("room"),
            duration=exam.get("duration")
        )
        db.add(db_exam)
    
    db.commit()
    return optimal_schedule

@app.get("/exams/")
async def get_exams(db: Session = Depends(get_db)):
    exams = db.query(Examination).all()
    return [
        {
            "id": e.id,
            "subject": e.subject,
            "exam_date": e.exam_date,
            "duration": e.duration,
            "room": e.room,
            "course": e.course,
            "semester": e.semester
        } for e in exams
    ]

@app.get("/exams/performance-analysis/{student_id}")
async def analyze_performance(student_id: int, db: Session = Depends(get_db)):
    analysis = ai_service.analyze_student_performance(student_id, db)
    return analysis

# Real-time Dashboard Analytics
@app.get("/dashboard/insights")
async def get_dashboard_insights(db: Session = Depends(get_db)):
    insights = ai_service.generate_dashboard_insights(db)
    return insights

@app.get("/dashboard/predictions")
async def get_predictions(db: Session = Depends(get_db)):
    predictions = ai_service.generate_institutional_predictions(db)
    return predictions

# AI Chat Assistant
@app.post("/ai/chat")
async def ai_chat(chat_request: ChatRequest, user: dict = Depends(get_current_user)):
    response = ai_service.chat_assistant(chat_request.query, user)
    return {"response": response}

# Document Processing with AI
@app.post("/documents/process")
async def process_document(file_data: str, doc_type: str):
    processed_data = ai_service.process_document(file_data, doc_type)
    return processed_data

# Health check
@app.get("/health")
async def health_check():
    return {"status": "healthy", "message": "Smart College ERP API is running"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
