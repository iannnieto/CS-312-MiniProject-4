# CS-312 MiniProject 4 – Frontend (React)

This folder contains the **React.js** frontend for the MiniProject 4 blog app.
It replaces the EJS templates from MiniProject 1 and talks to the Express
backend using JSON APIs.

## How to run

```bash
cd frontend
npm install
npm run dev
```

The app will start on **http://localhost:5173** by default.

Make sure the backend is also running on **http://localhost:8000** so that
API calls (signup/signin, posts CRUD) will succeed.

## Main React components

- `App.jsx` – top-level routes and currentUser state
- `pages/Auth.jsx` – Sign in / Sign up forms
- `pages/Home.jsx` – Home page with create/edit/delete and post list
- `pages/Profile.jsx` – Bonus "My Profile" view
- `components/BlogPostForm.jsx` – Create post form
- `components/EditPostForm.jsx` – Edit post form
- `components/PostList.jsx` / `components/PostItem.jsx` – Post rendering
- `components/Navbar.jsx` – navigation bar + sign in/out links
