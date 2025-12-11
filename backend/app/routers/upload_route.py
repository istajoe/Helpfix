from fastapi import APIRouter, File, UploadFile, Depends, HTTPException
from ..utils.storage import upload_fileobj
from ..utils.auth_util import get_current_user
from sqlalchemy.ext.asyncio import AsyncSession
from ..database import get_db
from ..models.proof_model import Proof
import io

router = APIRouter(prefix="/uploads", tags=["Uploads"])


@router.post("/upload")
async def upload(files: list[UploadFile] = File(...), service_id: int = None, user=Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    if user.role != "vendor":
        raise HTTPException(
            status_code=403, detail="Only vendors may upload proof")
    urls = []
    for f in files:
        content = await f.read()
        url = upload_fileobj(content, filename_prefix=f"proofs/{service_id}")
        urls.append(url)
    # Save proof record
    proof = Proof(service_id=service_id, vendor_id=user.id, media_urls=urls)
    db.add(proof)
    await db.commit()
    await db.refresh(proof)
    # update service status to completed (buyer will approve and release)
    from ..models.service_model import Service
    svc = await db.get(Service, service_id)
    svc.status = "completed"
    db.add(svc)
    await db.commit()
    return {"media_urls": urls}
