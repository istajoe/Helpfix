from sqlalchemy import Column, Integer, ForeignKey, JSON, String, DateTime
from sqlalchemy.sql import func
from ..database import Base


class Proof(Base):
    __tablename__ = "proofs"
    id = Column(Integer, primary_key=True, index=True)
    service_id = Column(Integer, ForeignKey("services.id"), nullable=False)
    vendor_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    media_urls = Column(JSON, nullable=False)  # list of urls
    notes = Column(String, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
