from pydantic import BaseModel
from typing import Optional


class PaymentCreate(BaseModel):
    service_id: int
    amount: float
    currency: Optional[str] = "NGN"


class PaymentOut(BaseModel):
    id: int
    service_id: int
    amount: float
    status: str

    class Config:
        orm_mode = True
