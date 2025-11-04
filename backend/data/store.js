// CS-312 MiniProject 4 – In-memory data store
const POST_CATEGORIES = ['Tech', 'Lifestyle', 'Education', 'Other'];

let users = [];
let nextUserId = 1;

let posts = [];
let nextPostId = 1;

function createUser({ user_id, password, name, city, age }) {
  const user = {
    id: nextUserId++,
    user_id,
    password,
    name: name || user_id,
    city: city || '',
    age: age || ''
  };
  users.push(user);
  return user;
}

function findUserByCredentials(user_id, password) {
  return users.find(
    (user) => user.user_id === user_id && user.password === password
  );
}

function findUserById(id) {
  return users.find((user) => user.id === Number(id));
}

function createPost({ title, content, category, authorId, authorName }) {
  const now = Date.now();
  const safeTitle = (title || '').toString().trim() || '(untitled)';
  const safeContent = (content || '').toString().trim();
  const safeCategory = POST_CATEGORIES.includes(category)
    ? category
    : 'Other';

  const post = {
    id: nextPostId++,
    title: safeTitle,
    content: safeContent,
    category: safeCategory,
    authorId: authorId ?? null,
    authorName: authorName || 'Anonymous',
    createdAt: now,
    updatedAt: now
  };

  posts.push(post);
  return post;
}

function findPostById(id) {
  return posts.find((post) => post.id === Number(id));
}

function deletePostById(id) {
  const index = posts.findIndex((post) => post.id === Number(id));
  if (index === -1) return false;
  posts.splice(index, 1);
  return true;
}

module.exports = {
  POST_CATEGORIES,
  users,
  posts,
  createUser,
  findUserByCredentials,
  findUserById,
  createPost,
  findPostById,
  deletePostById
};
