// CS-312 MiniProject 4 – Blog API backend

const express = require('express');
const path = require('path');
const cors = require('cors');

const {
  POST_CATEGORIES,
  users,
  posts,
  createUser,
  findUserByCredentials,
  findUserById,
  createPost,
  findPostById,
  deletePostById
} = require('./data/store');

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(express.json());

app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true
  })
);

app.use(express.static(path.join(__dirname, 'public')));

function sanitizeUser(user) {
  if (!user) return null;
  const { password, ...rest } = user;
  return rest;
}

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', users: users.length, posts: posts.length });
});

// Auth routes
app.post('/api/auth/signup', (req, res) => {
  const { user_id, password, name, city, age } = req.body || {};

  if (!user_id || !password) {
    return res
      .status(400)
      .json({ success: false, message: 'user_id and password are required' });
  }

  const existing = users.find((user) => user.user_id === user_id);
  if (existing) {
    return res
      .status(409)
      .json({ success: false, message: 'User already exists' });
  }

  const user = createUser({ user_id, password, name, city, age });
  res.json({ success: true, user: sanitizeUser(user) });
});

app.post('/api/auth/signin', (req, res) => {
  const { user_id, password } = req.body || {};
  const user = findUserByCredentials(user_id, password);

  if (!user) {
    return res
      .status(401)
      .json({ success: false, message: 'Invalid user_id or password' });
  }

  res.json({ success: true, user: sanitizeUser(user) });
});

// Post routes
app.get('/api/posts', (req, res) => {
  res.json(posts);
});

app.get('/api/posts/:id', (req, res) => {
  const post = findPostById(req.params.id);
  if (!post) {
    return res.status(404).json({ message: 'Post not found' });
  }
  res.json(post);
});

app.post('/api/posts', (req, res) => {
  const { title, content, category, authorId, authorName } = req.body || {};

  if (!authorId) {
    return res
      .status(400)
      .json({ message: 'authorId is required to create a post' });
  }

  const user = findUserById(authorId);
  if (!user) {
    return res.status(400).json({ message: 'Invalid authorId' });
  }

  const post = createPost({
    title,
    content,
    category,
    authorId: user.id,
    authorName: authorName || user.name
  });

  res.status(201).json(post);
});

app.put('/api/posts/:id', (req, res) => {
  const { title, content, category, currentUserId } = req.body || {};
  const post = findPostById(req.params.id);

  if (!post) {
    return res.status(404).json({ message: 'Post not found' });
  }

  if (!currentUserId) {
    return res
      .status(401)
      .json({ message: 'You must be signed in to edit a post' });
  }

  if (post.authorId !== Number(currentUserId)) {
    return res
      .status(403)
      .json({ message: 'You can only edit posts you created' });
  }

  if (typeof title === 'string') {
    post.title = title.trim() || post.title;
  }
  if (typeof content === 'string') {
    post.content = content.trim();
  }
  if (typeof category === 'string') {
    post.category = POST_CATEGORIES.includes(category)
      ? category
      : post.category;
  }
  post.updatedAt = Date.now();

  res.json(post);
});

app.delete('/api/posts/:id', (req, res) => {
  const { currentUserId } = req.body || {};
  const post = findPostById(req.params.id);

  if (!post) {
    return res.status(404).json({ message: 'Post not found' });
  }

  if (!currentUserId) {
    return res
      .status(401)
      .json({ message: 'You must be signed in to delete a post' });
  }

  if (post.authorId !== Number(currentUserId)) {
    return res
      .status(403)
      .json({ message: 'You can only delete posts you created' });
  }

  const ok = deletePostById(post.id);
  if (!ok) {
    return res.status(500).json({ message: 'Failed to delete post' });
  }

  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Blog API running at http://localhost:${PORT}`);
});
