import boto3
from botocore.client import Config
from ..config import settings
import uuid


def get_s3_client():
    if not settings.S3_ENDPOINT:
        return boto3.client(
            "s3",
            aws_access_key_id=settings.S3_KEY,
            aws_secret_access_key=settings.S3_SECRET,
        )
    # For DigitalOcean Spaces or custom endpoints
    return boto3.client(
        "s3",
        endpoint_url=settings.S3_ENDPOINT,
        aws_access_key_id=settings.S3_KEY,
        aws_secret_access_key=settings.S3_SECRET,
        config=Config(s3={'addressing_style': 'path'}),
    )


def upload_fileobj(fileobj, filename_prefix="uploads"):
    s3 = get_s3_client()
    key = f"{filename_prefix}/{uuid.uuid4().hex}"
    s3.put_object(Bucket=settings.S3_BUCKET, Key=key, Body=fileobj)
    if settings.S3_ENDPOINT:
        return f"{settings.S3_ENDPOINT}/{settings.S3_BUCKET}/{key}"
    # default AWS
    return f"https://{settings.S3_BUCKET}.s3.amazonaws.com/{key}"
