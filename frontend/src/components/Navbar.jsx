// Navigation bar

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar({ currentUser, setCurrentUser }) {
  const navigate = useNavigate();

  const handleSignOut = () => {
    setCurrentUser(null);
    navigate('/');
  };

  return (
    <header className="navbar">
      <Link to="/" className="navbar-title">CS-312 React Blog</Link>
      <div className="navbar-spacer" />
      {currentUser ? (
        <>
          <span>Hi, {currentUser.name}</span>
          <Link to="/profile">My Profile</Link>
          <button onClick={handleSignOut}>Sign out</button>
        </>
      ) : (
        <Link to="/auth">Sign in</Link>
      )}
    </header>
  );
}

export default Navbar;
