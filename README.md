# DTube — Video Streaming Platform

## System Architecture
Three-tier architecture:
- **Frontend:** React (Vite) running on port 5173
- **Backend:** Node.js + Express REST API on port 5000  
- **Database:** PostgreSQL with 5 tables

## Database Schema
- **users** — id, username, email, password (hashed), role, is_banned, is_deactivated, strike_count
- **videos** — id, title, description, thumbnail, video_url, views, is_published, user_id
- **comments** — id, text, user_id, video_id, created_at
- **likes** — user_id, video_id (composite primary key)
- **subscriptions** — subscriber_id, channel_id (composite primary key)
- **strikes** — id, user_id, admin_id, reason, category, video_id, comment_id

## Auth Flow
1. User registers → password hashed with bcrypt → stored in DB
2. User logs in → bcrypt compares hash → JWT signed with secret → returned to client
3. Client stores JWT in localStorage
4. Protected requests send JWT in Authorization header
5. verifyToken middleware validates signature on every protected route
6. isAdmin middleware checks role for admin-only routes

## Local Setup
1. Clone the repo
2. Backend: `cd server && npm install`
3. Create `.env` from `.env.example` and fill in values
4. Create PostgreSQL database named `dtube`
5. Run SQL schema files in pgAdmin
6. Start backend: `node index.js`
7. Frontend: `cd client && npm install && npm run dev`
8. Visit `http://localhost:5173`
