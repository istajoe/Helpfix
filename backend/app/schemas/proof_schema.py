from pydantic import BaseModel
from typing import List, Optional


class ProofCreate(BaseModel):
    service_id: int
    media_urls: List[str]
    notes: Optional[str]


class ProofOut(BaseModel):
    id: int
    service_id: int
    media_urls: List[str]
    notes: Optional[str]

    class Config:
        orm_mode = True
