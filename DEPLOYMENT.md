# Deployment

This project has two deployable parts:

- `backend`: FastAPI API for script analysis
- `frontend`: Vite React app with Firebase auth

## Backend on Render

1. Push this repo to GitHub.
2. In Render, create a new Web Service from the repo.
3. If Render does not use `render.yaml` automatically, use these settings:
   - Root directory: `backend`
   - Build command: `pip install -r requirements.txt`
   - Start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
4. Add environment variables:
   - `GEMINI_API_KEY`: your Gemini API key
   - `CORS_ORIGINS`: your frontend URL, for example `https://your-app.vercel.app`
5. After deployment, confirm `https://your-backend.onrender.com/health` returns `{"status":"ok"}`.

## Frontend on Vercel

1. Import the same GitHub repo in Vercel.
2. Set the project root directory to `frontend`.
3. Keep the default Vite commands:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Add environment variable:
   - `VITE_API_BASE_URL`: your Render backend URL, for example `https://your-backend.onrender.com`
5. Redeploy after changing `VITE_API_BASE_URL`.

## Firebase Auth

In Firebase Console, add your production frontend domain to Authentication > Settings > Authorized domains.
