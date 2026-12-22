import datetime

from sqlalchemy.orm import Mapped, mapped_column

from .BaseDbRecord import BaseDbRecord

# represents a positive or negative contribution to the inventory
class InventoryContributionDb(BaseDbRecord):
    __tablename__ = "InventoryContribution"

    id: Mapped[int] = mapped_column(primary_key=True)
    # the date of the compsumtion/production event
    date: Mapped[datetime.date] = mapped_column(index=True)
    # number of bags of pellet outgoing or ingoing the inventory
    quantity: Mapped[float]