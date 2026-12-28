import datetime
from pydantic import Field, BaseModel, ConfigDict
from .InventoryContributionResponse import InventoryContributionResponse

class InventoryContributionsResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    count:int
    contributions: list[InventoryContributionResponse]