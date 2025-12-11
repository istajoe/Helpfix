from pydantic import BaseModel


class ReviewCreate(BaseModel):
    service_id: int
    rating: float
    comment: str
