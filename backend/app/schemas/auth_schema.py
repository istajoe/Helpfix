from pydantic import BaseModel, EmailStr
from typing import Optional


class RegisterIn(BaseModel):
    firstname: Optional[str]
    lastname: Optional[str]
    email: EmailStr
    password: str
    role: Optional[str] = "buyer"
    phone: Optional[str]


class LoginIn(BaseModel):
    email: EmailStr
    password: str


class TokenOut(BaseModel):
    access_token: str
    token_type: str = "bearer"
