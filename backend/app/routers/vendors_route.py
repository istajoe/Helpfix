from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession
from ..database import get_db
from ..models.user_model import User
from sqlalchemy import text

router = APIRouter(prefix="/vendors", tags=["Vendors"])


@router.get("/")
async def find_vendors(lat: float = Query(...), lng: float = Query(...), radius_km: float = 10, db: AsyncSession = Depends(get_db)):
    """
    Simple Haversine query in SQL to find vendors within radius_km.
    Adjust for SQL injection safety — using bindparams is used below.
    """
    sql = text("""
    SELECT id, firstname, lastname, role, location_lat, location_lng,
    ( 6371 * acos( cos( radians(:lat) ) * cos( radians( location_lat ) ) * cos( radians( location_lng ) - radians(:lng) ) + sin( radians(:lat) ) * sin( radians( location_lat ) ) ) ) AS distance
    FROM users
    WHERE role='vendor' AND location_lat IS NOT NULL AND location_lng IS NOT NULL
    HAVING ( 6371 * acos( cos( radians(:lat) ) * cos( radians( location_lat ) ) * cos( radians( location_lng ) - radians(:lng) ) + sin( radians(:lat) ) * sin( radians( location_lat ) ) ) ) <= :radius
    ORDER BY distance LIMIT 100
    """)
    res = await db.execute(sql.bindparams(lat=lat, lng=lng, radius=radius_km))
    rows = res.fetchall()
    results = []
    for r in rows:
        results.append({
            "id": r[0],
            "firstname": r[1],
            "lastname": r[2],
            "role": r[3],
            "lat": r[4],
            "lng": r[5],
            "distance_km": float(r[6])
        })
    return results
