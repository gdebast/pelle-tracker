import os

# Where the data lives. SQLite for now; a Postgres URL later (milestone 7).
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./pellets.db")

# Folder with the built React app. Only mounted if it exists.
STATIC_DIR = os.getenv("STATIC_DIR", "static")

# Inside the HA app we only accept requests coming from the ingress gateway.
INGRESS_ONLY = os.getenv("INGRESS_ONLY", "false").lower() == "true"
INGRESS_GATEWAY = "172.30.32.2"