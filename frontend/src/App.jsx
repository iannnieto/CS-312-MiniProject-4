// CS-312 MiniProject 4 – Top-level React component

import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Auth from './pages/Auth';
import Profile from './pages/Profile';

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  return (
    <BrowserRouter>
      <Navbar currentUser={currentUser} setCurrentUser={setCurrentUser} />
      <main className="page-container">
        <Routes>
          <Route path="/" element={<Home currentUser={currentUser} />} />
          <Route path="/auth" element={<Auth setCurrentUser={setCurrentUser} />} />
          <Route path="/profile" element={<Profile currentUser={currentUser} />} />
          <Route path="*" element={<div>Page not found.</div>} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
