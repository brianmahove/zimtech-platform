# ZimTech Platform

Zimbabwe-only tech services full-stack platform connecting IT freelancers and clients.

**Contents:**
- `/client` — React.js frontend
- `/server` — Node.js Express/MongoDB backend with payments and chat

## Local Setup

### Prerequisites
- Node.js v18+
- npm
- MongoDB (local or Atlas)
- Stripe account (for payments)

### 1. Backend Setup

```sh
cd server
npm install
cp .env.sample .env    # Fill out env variables
npm run dev
```
`.env` example:
```
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret
STRIPE_SECRET=your_stripe_api_key
CLIENT_URL=http://localhost:3000
```

### 2. Frontend Setup

```sh
cd client
npm install
cp .env.sample .env    # Fill out env variables
npm start
```
`.env`:
```
REACT_APP_API_BASE=http://localhost:5000/api
```

### 3. Workflow

- Start backend (`npm run dev` in `server`)
- Start frontend (`npm start` in `client`)
- Frontend will proxy API requests

---

## Cloud Deployment

### Backend—Render/Railway/Heroku

- Push `/server` to GitHub.
- On Render:
  - New Web Service
  - Node version: 18+
  - `Start Command`: `npm run start`
  - Add all secrets in "Environment" settings.
  - Set `PORT=5000` or leave blank (Render assigns a port).

### Frontend—Vercel/Netlify

- Push `/client` to GitHub.
- On Vercel:
  - Import project, set framework (React).
  - Set `REACT_APP_API_BASE` to backend API.
- On Netlify:
  - Connect repo, select build command: `npm run build`, publish directory: `build`.
  - Set environment variables similarly.

### Stripe Payments

- On server, ensure your Stripe secret is set in cloud "Environment".
- In `client/.env`, your API endpoint can use your cloud backend URL.

### MongoDB Atlas

- Sign in: [mongodb.com/cloud](https://cloud.mongodb.com)
- Create cluster, whitelist your backend IP.
- Copy connection string to `server/.env`

---

## Real-time Chat (Socket.io)

- Works on cloud out-of-box.
- If using HTTPS, the client should connect via `wss://`.

---

## Custom Domain

- Frontend: Set custom domain in Vercel/Netlify Dashboard.
- Backend: Set subdomain in Render/Railway/Heroku.