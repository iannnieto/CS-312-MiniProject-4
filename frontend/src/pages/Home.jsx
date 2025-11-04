// Home page

import React, { useEffect, useState } from 'react';
import { API_BASE_URL } from '../api';
import BlogPostForm from '../components/BlogPostForm';
import EditPostForm from '../components/EditPostForm';
import PostList from '../components/PostList';

function Home({ currentUser }) {
  const [posts, setPosts] = useState([]);
  const [editingPost, setEditingPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/posts`);
        const data = await res.json();
        setPosts(data.slice().sort((postA, postB) => (postB.createdAt || 0) - (postA.createdAt || 0)));
      } catch (err) {
        console.error('Failed to load posts', err);
      } finally {
        setLoading(false);
      }
    };
    loadPosts();
  }, []);

  const handlePostCreated = (post) => {
    setPosts((prev) => [post, ...prev]);
  };

  const handleEditClick = (post) => {
    setEditingPost(post);
  };

  const handleDeleteClick = async (postId) => {
    if (!currentUser) {
      alert('You must be signed in to delete a post');
      return;
    }
    if (!window.confirm('Are you sure you want to delete this post?')) {
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/posts/${postId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentUserId: currentUser.id })
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        alert(data.message || 'Failed to delete post');
      } else {
        setPosts((prev) => prev.filter((post) => post.id !== postId));
      }
    } catch (err) {
      console.error('Delete post error', err);
      alert('Network or server error');
    }
  };

  const handlePostUpdated = (updatedPost) => {
    setPosts((prev) => prev.map((post) => (post.id === updatedPost.id ? updatedPost : post)));
    setEditingPost(null);
  };

  return (
    <div>
      {currentUser && !editingPost && (
        <BlogPostForm currentUser={currentUser} onPostCreated={handlePostCreated} />
      )}

      {editingPost && currentUser && (
        <EditPostForm
          post={editingPost}
          currentUser={currentUser}
          onUpdated={handlePostUpdated}
          onCancel={() => setEditingPost(null)}
        />
      )}

      {loading ? (
        <div className="card">Loading posts...</div>
      ) : (
        <PostList
          posts={posts}
          currentUser={currentUser}
          onEditClick={handleEditClick}
          onDeleteClick={handleDeleteClick}
        />
      )}
    </div>
  );
}

export default Home;
