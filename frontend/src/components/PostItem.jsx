// Single post display component

import React from 'react';

function PostItem({ post, currentUser, onEditClick, onDeleteClick }) {
  const isOwner = currentUser && currentUser.id === post.authorId;

  const created = new Date(post.createdAt || 0);
  const updated = new Date(post.updatedAt || post.createdAt || 0);
  const showUpdated = post.updatedAt && post.updatedAt !== post.createdAt;

  return (
    <article className="card">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <h3>{post.title}</h3>
        <span style={{ fontSize: '0.85rem', opacity: 0.8 }}>{post.category}</span>
      </header>
      <p style={{ whiteSpace: 'pre-wrap' }}>{post.content}</p>
      <footer style={{ fontSize: '0.85rem', opacity: 0.8 }}>
        <div>By {post.authorName || 'Anonymous'}</div>
        <div>Created: {isNaN(created) ? 'Unknown' : created.toLocaleString()}</div>
        {showUpdated && (
          <div>Updated: {isNaN(updated) ? 'Unknown' : updated.toLocaleString()}</div>
        )}
      </footer>

      {isOwner && (
        <div className="button-row">
          <button onClick={() => onEditClick(post)}>Edit</button>
          <button className="danger" onClick={() => onDeleteClick(post.id)}>
            Delete
          </button>
        </div>
      )}
    </article>
  );
}

export default PostItem;
