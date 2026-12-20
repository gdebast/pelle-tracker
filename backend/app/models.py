import datetime as dt

from sqlalchemy.orm import Mapped, mapped_column

from .db import Base


class Record(Base):
    __tablename__ = "records"

    id: Mapped[int] = mapped_column(primary_key=True)
    date: Mapped[dt.date] = mapped_column(index=True)
    bags: Mapped[float]