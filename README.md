# TodoApi

Monorepo with separate **backend** (ASP.NET Core API) and **frontend** (React + Vite).

| Folder | Stack |
|--------|--------|
| [backend/](backend/) | ASP.NET Core 9 — `POST /api/login` |
| [frontend/](frontend/) | React + TypeScript + Vite |

## Quick start

**Backend** (API on http://localhost:5020):

```powershell
cd backend
.\run.ps1
```

If port 5020 is busy, `run.ps1` stops the old process first. You can still use `dotnet run --launch-profile http` after stopping any prior instance (Ctrl+C in that terminal).

**Frontend** (app on http://localhost:5173):

```bash
cd frontend
npm install
npm run dev
```

See each folder's README for details, test credentials, and build commands.

## MySQL (backend)

1. Create database: `CREATE DATABASE todoapi CHARACTER SET utf8mb4;`
2. Copy `backend/appsettings.Development.json.example` → `backend/appsettings.Development.json` and set your MySQL password.
3. Apply migrations (first time or after model changes):

```powershell
cd backend
dotnet ef database update
```

On startup, the API runs migrations and seeds `matt` / `wenliang` (hashed) if the `Users` table is empty.

**Auth APIs:** `POST /api/register` (create account), `POST /api/login` (verify against MySQL). Frontend: `/login` and `/register`.
