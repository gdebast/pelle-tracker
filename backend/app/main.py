import os
from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles

from .config import INGRESS_GATEWAY, INGRESS_ONLY, STATIC_DIR
from .Database.db import engine
from .Database.InventoryContributionDb import InventoryContributionDb
from .WebApi.InventoryContributionRouter import inventoryContributionRouter
from .WebApi.InventoryRouter import inventoryRouter

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Runs once at startup: create the tables if they do not exist yet.
    InventoryContributionDb.metadata.create_all(engine)
    yield


app = FastAPI(title="Pellet tracker", lifespan=lifespan)


@app.middleware("http")
async def ingress_only(request: Request, call_next):
    if INGRESS_ONLY and (request.client is None or request.client.host != INGRESS_GATEWAY):
        return JSONResponse({"detail": "Forbidden"}, status_code=403)
    return await call_next(request)


@app.get("/api/health")
def health():
    return {"status": "ok"}


app.include_router(inventoryContributionRouter)
app.include_router(inventoryRouter)

# Must stay LAST: the "/" mount catches everything not matched above.
if os.path.isdir(STATIC_DIR):
    app.mount("/", StaticFiles(directory=STATIC_DIR, html=True), name="static")