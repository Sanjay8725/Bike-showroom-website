# Bike Showroom Architecture

This repository is organized as a bike showroom platform with a static HTML/CSS frontend.

## Structure

- `frontend/` - static customer and admin UI pages
- `backend/` - API server and business logic
- `database/` - schema, migrations, and seed data
- `docs/` - architecture and implementation notes

## Frontend Stack

- HTML5
- CSS3
- Optional plain JavaScript for interactions if needed later

## Core Modules

- Inventory management
- Product categories and brands
- Bike details and pricing
- Customer enquiries and orders
- Authentication and admin dashboard

## Run locally

Install dependencies once in each project:

```powershell
cd backend
npm install

cd ..\frontend
npm install
```

Set `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `SUPABASE_ANON_KEY` in `backend/.env`.
Run each service in a separate terminal, from its own directory:

```powershell
# Terminal 1
cd backend
npm start
```

```powershell
# Terminal 2
cd frontend
npm start
```

The frontend is available at `http://localhost:5173` and the API at `http://localhost:5500`.
