# How to start the dev-container

1. Open Docker desktop
2. Open VS Code here
3. `>> Dev Containers: Rebuild and Reopen in Container`
4. Wait for a minute
5. in VS code: Terminal → Run Task → **Start Home Assistant**
6. Wait for HA core to be downloaded
7. Open `http://localhost:7123/`

# how to run the backend locally

1. cd backend
2. powershell
3. .venv\Scripts\Activate.ps1
4. uvicorn app.main:app --reload
5. Swagger: http://localhost:8000/docs

# how to run the backend tests

1. cd backend
2. pytest

# how to run the front-end locally

1. run the backend locally
2. cd frontend
3. npm run dev

# how to run playwright component test

1. cd frontend
2. npm run ct

# how to run playwright end-to-end test

1. run local docker container
2. cd frontend
3. npm run e2e

# how to run local docker container

1. start docker desktop
2. powershell
3. docker build -t local/pellet-tracker .
4. docker run --rm -p 8099:8099 -e INGRESS_ONLY=false -v ${PWD}/.data:/data local/pellet-tracker
