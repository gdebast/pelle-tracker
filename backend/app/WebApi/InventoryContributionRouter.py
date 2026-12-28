import datetime
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from ..Database.db import get_db
from ..Database.InventoryContributionDb import InventoryContributionDb
from .InventoryContributionResponse import InventoryContributionResponse
from .InventoryContributionRequest import InventoryContributionRequest
from .InventoryContributionsResponse import InventoryContributionsResponse

inventoryContributionRouter = APIRouter(prefix="/api/inventorycontributions", tags=["inventorycontributions"])

DbSession = Annotated[Session, Depends(get_db)]


@inventoryContributionRouter.get("", response_model=InventoryContributionsResponse)
def list_records(
    db: DbSession,
    date_from: datetime.date | None = None,
    date_to: datetime.date | None = None,
    top: int | None = None,
    skip: int | None = None
):

    count_stmt = select(func.count()).select_from(InventoryContributionDb)
    count = db.scalar(count_stmt)
    
    stmt = select(InventoryContributionDb).order_by(InventoryContributionDb.date.desc(), InventoryContributionDb.id)
    if date_from:
        stmt = stmt.where(InventoryContributionDb.date >= date_from)
    if date_to:
        stmt = stmt.where(InventoryContributionDb.date <= date_to)
    if skip:
        stmt = stmt.offset(skip)
    if top:
        stmt = stmt.limit(top)
    inventoryContributions = db.scalars(stmt).all()
    return InventoryContributionsResponse(contributions=inventoryContributions, count=count)


@inventoryContributionRouter.post("", response_model=InventoryContributionResponse, status_code=201)
def create_record(payload: InventoryContributionRequest, db: DbSession):
    record = InventoryContributionDb(**payload.model_dump())
    db.add(record)
    db.commit()
    db.refresh(record)
    return record


@inventoryContributionRouter.post("/bulk", response_model=list[InventoryContributionResponse], status_code=201)
def create_records_bulk(payloads: list[InventoryContributionRequest], db: DbSession):
    records = [InventoryContributionDb(**p.model_dump()) for p in payloads]
    db.add_all(records)
    db.commit()
    for r in records:
        db.refresh(r)
    return records


@inventoryContributionRouter.put("/{id}", response_model=InventoryContributionResponse)
def update_record(id: int, payload: InventoryContributionRequest, db: DbSession):
    record = db.get(InventoryContributionDb, id)
    if record is None:
        raise HTTPException(status_code=404, detail="Record not found")
    record.date = payload.date
    record.quantity = payload.quantity
    db.commit()
    db.refresh(record)
    return record


@inventoryContributionRouter.delete("/{id}", status_code=204)
def delete_record(id: int, db: DbSession):
    record = db.get(InventoryContributionDb, id)
    if record is None:
        raise HTTPException(status_code=404, detail="Inventory Contribution not found")
    db.delete(record)
    db.commit()
    return Response(status_code=204)