// Profile page

import React, { useEffect, useState } from 'react';
import { API_BASE_URL } from '../api';
import PostList from '../components/PostList';

function Profile({ currentUser }) {
  const [myPosts, setMyPosts] = useState([]);

  useEffect(() => {
    if (!currentUser) return;

    const loadMyPosts = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/posts`);
        const data = await res.json();
        setMyPosts(data.filter((post) => post.authorId === currentUser.id));
      } catch (err) {
        console.error('Failed to load posts for profile', err);
      }
    };

    loadMyPosts();
  }, [currentUser]);

  if (!currentUser) {
    return <div className="card">Must sign in to view profile.</div>;
  }

  return (
    <div>
      <section className="card">
        <h2>My Profile</h2>
        <p><strong>User ID:</strong> {currentUser.user_id}</p>
        <p><strong>Name:</strong> {currentUser.name}</p>
        {currentUser.city && <p><strong>City:</strong> {currentUser.city}</p>}
        {currentUser.age && <p><strong>Age:</strong> {currentUser.age}</p>}
      </section>

      <section>
        <h3>My posts</h3>
        <PostList
          posts={myPosts}
          currentUser={currentUser}
          onEditClick={() => {}}
          onDeleteClick={() => {}}
        />
        {!myPosts.length && (
          <div className="card">You have not written any posts yet.</div>
        )}
      </section>
    </div>
  );
}

export default Profile;
