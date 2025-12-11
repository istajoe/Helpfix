from pydantic import BaseModel


class DisputeCreate(BaseModel):
    service_id: int
    reason: str
