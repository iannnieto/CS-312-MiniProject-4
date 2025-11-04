# CS-312 MiniProject 4 – Backend (Express API)

This folder contains the **Node.js / Express** backend for the MiniProject 4 blog app.
It replaces the EJS rendering from MiniProject 1 with a **JSON API** that a React
frontend can call.

## How to run

```bash
cd backend
npm install
npm run dev   # uses nodemon, or:
npm start     # plain node
```

The server will start on **http://localhost:8000** by default.

## Available endpoints

- `GET  /api/health` – simple health check
- `POST /api/auth/signup` – create a user (body: user_id, password, name?, city?, age?)
- `POST /api/auth/signin` – sign in (body: user_id, password)
- `GET  /api/posts` – list all posts
- `GET  /api/posts/:id` – fetch a single post by id
- `POST /api/posts` – create a post (requires authorId)
- `PUT  /api/posts/:id` – update a post (requires currentUserId, must match authorId)
- `DELETE /api/posts/:id` – delete a post (requires currentUserId, must match authorId)

All data is stored **in memory** in `data/store.js`. You do not need a real database
for this assignment, but you can swap it in later without changing the React code.
