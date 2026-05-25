# Todo Web (React)

Vite + React + TypeScript frontend for the TodoApi login flow.

## Prerequisites

- [.NET 9 SDK](https://dotnet.microsoft.com/download)
- [Node.js](https://nodejs.org/) (LTS recommended)

## Run the backend

From the `backend` folder:

```bash
cd backend
dotnet run --launch-profile http
```

API base URL: **http://localhost:5020**

## Run the frontend

From this folder (`frontend`):

```bash
npm install
npm run dev
```

App URL: **http://localhost:5173**

Optional: copy `.env` and set `VITE_API_URL` if the API runs on a different host/port.

## Test credentials

| Field    | Value      |
|----------|------------|
| Username | `matt`     |
| Password | `wenliang` |

## Routes

| Path    | Description                          |
|---------|--------------------------------------|
| `/login`| Sign in (redirects to `/home` if already logged in) |
| `/home` | Protected welcome page; sign out returns to `/login` |

Auth state is stored in `sessionStorage` (`isLoggedIn`, `username`).

## Production build

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```
