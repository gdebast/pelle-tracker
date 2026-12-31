$ErrorActionPreference = "Stop"
Push-Location backend;  .venv\Scripts\python -m pytest;                Pop-Location
Push-Location frontend; npm run typecheck; npm run ct; npm run build;  Pop-Location
Write-Host "All good"