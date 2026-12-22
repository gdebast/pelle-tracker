import datetime
from collections.abc import Sequence

from ..Database.InventoryContributionDb import InventoryContributionDb
from .InventoryResponse import InventoryResponse
from .InventoryPoint import InventoryPoint

def computeInventory(contributions: Sequence[InventoryContributionDb], from_date: datetime.date | None) -> InventoryResponse:

  points: list[InventoryPoint] = []
  currentInventory: float = 0.0
  for contribution in contributions:
    currentInventory += contribution.quantity
    if from_date is None or contribution.date >= from_date:
      points.append(InventoryPoint(date=contribution.date, inventory=currentInventory))

  return InventoryResponse(points=points)