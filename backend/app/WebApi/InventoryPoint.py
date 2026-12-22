import datetime
from pydantic import Field, BaseModel, ConfigDict

class InventoryPoint(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    date: datetime.date = Field(description="date of the inventory point.")
    inventory: float = Field(description="inventory at this date.")
