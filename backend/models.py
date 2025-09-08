from sqlalchemy import Column, Integer, String, DateTime, Boolean, ForeignKey, UniqueConstraint
from sqlalchemy.orm import relationship
from .database import Base

class Customer(Base):
    __tablename__ = "customers"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(120), nullable=False)
    email = Column(String(255), nullable=False, unique=True)
    phone = Column(String(50), nullable=True)
    newsletter_signup = Column(Boolean, default=False)
    reservations = relationship("Reservation", back_populates="customer")

class Reservation(Base):
    __tablename__ = "reservations"
    id = Column(Integer, primary_key=True, index=True)
    customer_id = Column(Integer, ForeignKey("customers.id"), nullable=False)
    time_slot = Column(DateTime, nullable=False, index=True)
    table_number = Column(Integer, nullable=False)
    customer = relationship("Customer", back_populates="reservations")
    __table_args__ = (UniqueConstraint("time_slot", "table_number", name="uq_timeslot_table"),)
