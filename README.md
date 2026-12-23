# How to start the dev-container

1. Open Docker desktop
2. Open VS Code here
3. `>> Dev Containers: Rebuild and Reopen in Container`
4. Wait for a minute
5. in VS code: Terminal → Run Task → **Start Home Assistant**
6. Wait for HA core to be downloaded
7. Open `http://localhost:7123/`

# Run only the backend

1. cd backend
2. powershell
3. .venv\Scripts\Activate.ps1
4. uvicorn app.main:app --reload
5. Swagger: http://localhost:8000/docs

# how to run the backend tests

1. cd backend
2. pytest

# how to run the front-end

1. cd frontend
2. npm run dev
