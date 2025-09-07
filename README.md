# E‑Commerce SPA (Assignment)

Single‑page web app with JWT auth, product CRUD with filters, and a persistent (server‑side) cart.

## Tech
- **Backend:** Node/Express, MongoDB (Mongoose), JWT, CORS
- **Frontend:** React (Vite), React Router, Axios, TailwindCSS
- **Auth:** JWT (7 days), Bearer token
- **Cart persistence:** Stored in MongoDB by user, survives logout

## Local setup
### 1) Backend
```bash
cd backend
cp .env.example .env
# fill MONGODB_URI and JWT_SECRET
npm i
npm run dev
```
API runs on `http://localhost:4000` and seeds sample products on first run.

### 2) Frontend
```bash
cd ../frontend
npm i
# Optional: point to hosted API in .env
echo "VITE_API_BASE=http://localhost:4000" > .env
npm run dev
```
App on `http://localhost:5173`.

## API (high level)
- `POST /api/auth/signup {name,email,password}` → `{token,user}`
- `POST /api/auth/login {email,password}` → `{token,user}`
- `GET /api/items?category=&q=&priceMin=&priceMax=&page=&limit=`
- `POST /api/items` (auth) create
- `PUT /api/items/:id` (auth) update
- `DELETE /api/items/:id` (auth) delete
- `GET /api/cart` (auth) get cart
- `POST /api/cart/add {itemId,qty}` (auth)
- `PATCH /api/cart/update {itemId,qty}` (auth)
- `DELETE /api/cart/clear` (auth)

## Deployment (quick)
### Backend → Render
1. Push this repo to GitHub.
2. Create a **Render** Web Service (Node).
3. Build command: `npm i`  
   Start command: `node server.js`
4. Environment:
   - `MONGODB_URI` = MongoDB Atlas string
   - `JWT_SECRET` = strong secret
   - `CORS_ORIGIN` = your frontend URL (e.g., `https://your-frontend.vercel.app`)

### Frontend → Vercel
1. Import `frontend` folder.
2. Environment variable: `VITE_API_BASE` = your Render backend URL.
3. Build command: `npm run build`
4. Output directory: `dist`

## Admin note
For simplicity, item create/update/delete require any authenticated user. In production, gate with roles.

## Professional UI
- Clean header, brand color, rounded cards, clear CTAs.
- Product grid with price, image, quick add‑to‑cart.
- Filter sidebar (search, category, min/max price).
- Cart with quantity controls and live totals.
