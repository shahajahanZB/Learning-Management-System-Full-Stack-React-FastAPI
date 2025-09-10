from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
import os

# Database URL - Use PostgreSQL for production on Render
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./college_erp.db")

# Fix for Render PostgreSQL URL format
if DATABASE_URL.startswith("postgres://"):
    DATABASE_URL = DATABASE_URL.replace("postgres://", "postgresql://", 1)

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
