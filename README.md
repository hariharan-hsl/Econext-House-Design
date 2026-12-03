# EcoNext (MERN + Three.js) — House Construction Website

Static-style marketing site with a contact/enquiry form that saves to MongoDB Atlas and Formspree.

## Stack
- Client: React (Vite), Three.js via @react-three/fiber + @react-three/drei, Framer Motion
- Server: Node.js, Express, Mongoose
- DB: MongoDB Atlas

## Run locally

### 1) Server
```bash
cd server
cp .env.example .env   # or edit .env directly
# set MONGODB_URI (Atlas) and CLIENT_ORIGIN if needed
npm install
npm run dev
```
Server runs on `http://localhost:5000`.


### 2) Client
```bash
cd client
cp .env.example .env
npm install
npm run dev
```
Client runs on `http://localhost:5173`.

For Vercel, production builds default to `https://econext-house-design.onrender.com`; optionally set `VITE_API_BASE` in the project environment variables to override it, then redeploy. Contact submissions are also sent to the configured Formspree form. Set `CLIENT_ORIGIN` on the API service to a comma-separated list of allowed Vercel origins (no trailing slashes) when production and preview URLs are both used. Local development on `http://localhost:5173` is allowed automatically.

## MongoDB Atlas setup
1. Create a cluster in MongoDB Atlas.
2. Create a database user and allow your IP (Network Access).
3. Copy the connection string and set it in `server/.env` as `MONGODB_URI`.

## API
- `GET /` — API status
- `GET /api/health` — health check
- `POST /api/enquiries` — create enquiry
- `GET /api/enquiries` — list enquiries (basic)

## Notes
- Update phone/email/brand text in the components as needed.
- The 3D house is in `client/src/components/HouseScene.jsx` (customize materials, shapes, animation).
