from pydantic import Field, BaseModel, ConfigDict

from .InventoryPoint import InventoryPoint

class InventoryResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    points: list[InventoryPoint] = Field(description="the inventory points.")