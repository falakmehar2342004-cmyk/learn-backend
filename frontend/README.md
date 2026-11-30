# JobConnect Frontend

React + Vite + Tailwind CSS frontend for the JobConnect recruitment portal.

## Setup

1. Make sure the backend is running on `http://localhost:5000`.
2. Copy `.env.example` to `.env` (or create `.env`) and set:
   `VITE_API_URL=http://localhost:5000/api`
3. In this folder run:

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Important backend assumptions

- Backend uses cookie authentication and has `cookie-parser` and CORS credentials enabled.
- Frontend requests use Axios `withCredentials: true`.
- Public registration creates Candidate users.
- Admin user must be created/assigned on the backend, not through public registration.
- Expected endpoints:
  - `/auth/register`, `/auth/login`, `/auth/me`, `/auth/logout`
  - `/jobs`, `/jobs/:id`
  - `/categories`, `/categories/:id`
  - `/applications`, `/applications/my`, `/applications/:id/status`
  - `/admin/dashboard`

If your backend returns a different response property shape, the API helpers accept common variants, but check the response in Postman if something differs.
