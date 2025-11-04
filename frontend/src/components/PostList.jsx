// List of posts

import React from 'react';
import PostItem from './PostItem';

function PostList({ posts, currentUser, onEditClick, onDeleteClick }) {
  if (!posts.length) {
    return <div className="card">No posts yet. Be the first to write one!</div>;
  }

  return (
    <>
      {posts.map((post) => (
        <PostItem
          key={post.id}
          post={post}
          currentUser={currentUser}
          onEditClick={onEditClick}
          onDeleteClick={onDeleteClick}
        />
      ))}
    </>
  );
}

export default PostList;
