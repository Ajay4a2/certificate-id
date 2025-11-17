# Certificate System (Node.js + Express + MongoDB)

What this does:

- Admin panel to add users (name, course)
- Auto-generate unique ID for each user
- Auto-generate QR image per user pointing to verification link
- Store user record in MongoDB with qr path
- Public verification page: /verify?id=<UNIQUE_ID>
- Serve QR images statically from /qr/<id>.png

## Quick start

1. Install MongoDB and start it (or use MongoDB Atlas)
2. Copy `.env.example` to `.env` and fill values
3. Install dependencies and start server:
   ```bash
   cd backend
   npm install
   npm start
   ```
