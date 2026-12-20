import datetime as dt

from pydantic import BaseModel, ConfigDict, Field


class RecordIn(BaseModel):
    """What the client sends (no id)."""

    date: dt.date
    bags: float = Field(ge=0, description="Number of pellet bags in stock")


class RecordOut(RecordIn):
    """What the API returns (with id)."""

    model_config = ConfigDict(from_attributes=True)

    id: int