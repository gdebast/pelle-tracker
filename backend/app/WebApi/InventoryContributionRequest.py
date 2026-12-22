import datetime
from pydantic import Field, BaseModel

class InventoryContributionRequest(BaseModel):

    date: datetime.date = Field(description="date of the inventory contribution.")
    quantity: float = Field(description="quantity of the inventory contribution.")