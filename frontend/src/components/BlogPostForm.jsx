// Form for creating a new blog post

import React, { useState } from 'react';
import { API_BASE_URL } from '../api';

function BlogPostForm({ currentUser, onPostCreated }) {
  const [form, setForm] = useState({
    title: '',
    content: '',
    category: 'Other'
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (evt) => {
    const { name, value } = evt.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (evt) => {
    evt.preventDefault();

    if (!currentUser) {
      alert('You must be signed in to create a post.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          authorId: currentUser.id,
          authorName: currentUser.name
        })
      });

      const data = await res.json();
      if (res.ok) {
        onPostCreated(data);
        setForm({ title: '', content: '', category: 'Other' });
      } else {
        alert(data.message || 'Failed to create post');
      }
    } catch (err) {
      console.error('Create post error', err);
      alert('Network or server error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h3>Create a new post</h3>
      <form onSubmit={handleSubmit}>
        <label>
          Title
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="My awesome blog post"
            required
          />
        </label>

        <label>
          Category
          <input
            type="text"
            name="category"
            value={form.category}
            onChange={handleChange}
            placeholder="Tech, Lifestyle, Education, Other..."
          />
        </label>

        <label>
          Content
          <textarea
            name="content"
            value={form.content}
            onChange={handleChange}
            placeholder="Write blog content here..."
            required
          />
        </label>

        <button type="submit" className="primary" disabled={loading}>
          {loading ? 'Posting...' : 'Publish post'}
        </button>
      </form>
    </div>
  );
}

export default BlogPostForm;
