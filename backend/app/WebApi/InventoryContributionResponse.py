import datetime
from pydantic import Field, BaseModel, ConfigDict

class InventoryContributionResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id:int
    date: datetime.date = Field(description="date of the inventory contribution.")
    quantity: float = Field(description="quantity of the inventory contribution.")