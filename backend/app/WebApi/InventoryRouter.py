import datetime
from typing import Annotated

from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..Database.db import get_db
from ..Database.InventoryContributionDb import InventoryContributionDb
from .InventoryResponse import InventoryResponse
from .ComputeInventory import computeInventory

inventoryRouter = APIRouter(prefix="/api/inventory", tags=["inventory"])

DbSession = Annotated[Session, Depends(get_db)]


@inventoryRouter.get("", response_model=InventoryResponse)
def inventory(
    db: DbSession,
    date_from: datetime.date | None = None,
    date_to: datetime.date | None = None,
):
    stmt = select(InventoryContributionDb).order_by(InventoryContributionDb.date, InventoryContributionDb.id)
    if date_to:
        stmt = stmt.where(InventoryContributionDb.date <= date_to)
    inventoryContributions = db.scalars(stmt).all()
    return computeInventory(inventoryContributions, date_from)