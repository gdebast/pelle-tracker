import datetime as dt
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy import select
from sqlalchemy.orm import Session

from .db import get_db
from .models import Record
from .schemas import RecordIn, RecordOut

router = APIRouter(prefix="/api/records", tags=["records"])

DbSession = Annotated[Session, Depends(get_db)]


@router.get("", response_model=list[RecordOut])
def list_records(
    db: DbSession,
    date_from: dt.date | None = None,
    date_to: dt.date | None = None,
):
    stmt = select(Record).order_by(Record.date, Record.id)
    if date_from:
        stmt = stmt.where(Record.date >= date_from)
    if date_to:
        stmt = stmt.where(Record.date <= date_to)
    return db.scalars(stmt).all()


@router.post("", response_model=RecordOut, status_code=201)
def create_record(payload: RecordIn, db: DbSession):
    record = Record(**payload.model_dump())
    db.add(record)
    db.commit()
    db.refresh(record)
    return record


@router.post("/bulk", response_model=list[RecordOut], status_code=201)
def create_records_bulk(payloads: list[RecordIn], db: DbSession):
    records = [Record(**p.model_dump()) for p in payloads]
    db.add_all(records)
    db.commit()
    for r in records:
        db.refresh(r)
    return records


@router.put("/{record_id}", response_model=RecordOut)
def update_record(record_id: int, payload: RecordIn, db: DbSession):
    record = db.get(Record, record_id)
    if record is None:
        raise HTTPException(status_code=404, detail="Record not found")
    record.date = payload.date
    record.bags = payload.bags
    db.commit()
    db.refresh(record)
    return record


@router.delete("/{record_id}", status_code=204)
def delete_record(record_id: int, db: DbSession):
    record = db.get(Record, record_id)
    if record is None:
        raise HTTPException(status_code=404, detail="Record not found")
    db.delete(record)
    db.commit()
    return Response(status_code=204)