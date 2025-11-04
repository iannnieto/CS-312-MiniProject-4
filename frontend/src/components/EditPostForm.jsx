// Form for editing an existing post

import React, { useState } from 'react';
import { API_BASE_URL } from '../api';

function EditPostForm({ post, currentUser, onUpdated, onCancel }) {
  const [form, setForm] = useState({
    title: post.title,
    content: post.content,
    category: post.category
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (evt) => {
    const { name, value } = evt.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (evt) => {
    evt.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/posts/${post.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          currentUserId: currentUser?.id
        })
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.message || 'Failed to update post');
      } else {
        onUpdated(data);
      }
    } catch (err) {
      console.error('Update post error', err);
      alert('Network or server error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h3>Edit post</h3>
      <form onSubmit={handleSubmit}>
        <label>
          Title
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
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
          />
        </label>

        <label>
          Content
          <textarea
            name="content"
            value={form.content}
            onChange={handleChange}
            required
          />
        </label>

        <div className="button-row">
          <button type="submit" className="primary" disabled={loading}>
            {loading ? 'Saving...' : 'Save changes'}
          </button>
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditPostForm;
