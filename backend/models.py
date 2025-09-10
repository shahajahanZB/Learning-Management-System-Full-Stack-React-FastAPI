from sqlalchemy import Column, Integer, String, Float, DateTime, Boolean, Text, ForeignKey
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import relationship
from datetime import datetime

Base = declarative_base()

class Student(Base):
    __tablename__ = "students"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    phone = Column(String)
    course = Column(String)
    semester = Column(Integer)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    admissions = relationship("Admission", back_populates="student")
    fees = relationship("Fee", back_populates="student")

class Admission(Base):
    __tablename__ = "admissions"
    
    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.id"))
    application_date = Column(DateTime)
    status = Column(String, default="pending")
    ai_score = Column(Float)
    documents_verified = Column(Boolean, default=False)
    
    student = relationship("Student", back_populates="admissions")

class Fee(Base):
    __tablename__ = "fees"
    
    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.id"))
    amount = Column(Float)
    fee_type = Column(String)
    due_date = Column(DateTime)
    paid_date = Column(DateTime, nullable=True)
    status = Column(String, default="pending")
    
    student = relationship("Student", back_populates="fees")

class HostelRoom(Base):
    __tablename__ = "hostel_rooms"
    
    id = Column(Integer, primary_key=True, index=True)
    room_number = Column(String, unique=True)
    room_type = Column(String)  # single, double, triple
    capacity = Column(Integer)
    occupied_by = Column(Integer, ForeignKey("students.id"), nullable=True)
    amenities = Column(Text)
    floor = Column(Integer)
    building = Column(String)

class Examination(Base):
    __tablename__ = "examinations"
    
    id = Column(Integer, primary_key=True, index=True)
    subject = Column(String)
    exam_date = Column(DateTime)
    duration = Column(Integer)  # in minutes
    room = Column(String)
    course = Column(String)
    semester = Column(Integer)

class Staff(Base):
    __tablename__ = "staff"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    employee_id = Column(String, unique=True)
    department = Column(String)
    role = Column(String)
    email = Column(String)
    phone = Column(String)

class AIInsight(Base):
    __tablename__ = "ai_insights"
    
    id = Column(Integer, primary_key=True, index=True)
    insight_type = Column(String)
    content = Column(Text)
    confidence_score = Column(Float)
    created_at = Column(DateTime, default=datetime.utcnow)
    entity_id = Column(Integer)
    entity_type = Column(String)
