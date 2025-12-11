from pydantic import BaseModel
from typing import Optional


class ServiceCreate(BaseModel):
    category: str
    description: str
    address: Optional[str]
    lat: Optional[float]
    lng: Optional[float]
    price: Optional[float]


class ServiceOut(BaseModel):
    id: int
    buyer_id: int
    vendor_id: Optional[int]
    category: str
    description: str
    address: Optional[str]
    price: Optional[float]
    status: str

    class Config:
        orm_mode = True
