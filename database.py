"""
SQLAlchemy Database Configuration and Models for database.db
Career & Education Advisor
"""

import os
import json
from datetime import datetime
from sqlalchemy import (
    create_engine,
    Column,
    Integer,
    String,
    Text,
    DateTime,
    ForeignKey,
    Enum,
)
from sqlalchemy.orm import declarative_base, relationship, sessionmaker

DATABASE_FILE = os.path.join(os.path.dirname(__file__), "database.db")
DATABASE_URL = f"sqlite:///{DATABASE_FILE}"

engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False},
    echo=False
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    uid = Column(String(255), unique=True, nullable=False, index=True)
    email = Column(String(255), nullable=False, index=True)
    password_hash = Column(String(255), nullable=True)
    display_name = Column(String(255), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    profile = relationship("Profile", back_populates="user", uselist=False, cascade="all, delete-orphan")
    saved_degrees = relationship("SavedDegree", back_populates="user", cascade="all, delete-orphan")
    saved_careers = relationship("SavedCareer", back_populates="user", cascade="all, delete-orphan")


class Profile(Base):
    __tablename__ = "profiles"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    user_type = Column(String(50), nullable=False, default="school_student")
    name = Column(String(255), nullable=True)
    age = Column(Integer, nullable=True)
    stream = Column(String(255), nullable=True)
    education_level = Column(String(255), nullable=True)
    current_role = Column(String(255), nullable=True)
    skills = Column(Text, default="[]")  # JSON string
    interests = Column(Text, default="[]")  # JSON string
    budget = Column(String(50), default="Medium")
    location = Column(String(255), default="Remote / Hybrid")
    timeline = Column(String(100), default="1 year")
    work_mode = Column(String(50), default="Hybrid")
    riasec_scores = Column(Text, default="{}")  # JSON string
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    user = relationship("User", back_populates="profile")


class SavedDegree(Base):
    __tablename__ = "saved_degrees"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    degree_id = Column(String(100), nullable=False)
    degree_title = Column(String(255), nullable=False)
    branch_name = Column(String(255), nullable=True)
    notes = Column(Text, nullable=True)
    saved_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="saved_degrees")


class SavedCareer(Base):
    __tablename__ = "saved_careers"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    career_id = Column(String(100), nullable=False)
    career_title = Column(String(255), nullable=False)
    match_score = Column(Integer, nullable=True)
    notes = Column(Text, nullable=True)
    saved_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="saved_careers")


def init_db():
    Base.metadata.create_all(bind=engine)
    print(f"SQLite database initialized at {DATABASE_FILE}")


if __name__ == "__main__":
    init_db()
