from pydantic import BaseModel, EmailStr
from typing import Optional


class UserOut(BaseModel):
    id: int
    email: EmailStr
    firstname: Optional[str]
    lastname: Optional[str]
    phone: Optional[str]
    role: str
    is_verified: bool

    class Config:
        orm_mode = True


class UserUpdate(BaseModel):
    firstname: Optional[str]
    lastname: Optional[str]
    phone: Optional[str]
    location_lat: Optional[float]
    location_lng: Optional[float]
