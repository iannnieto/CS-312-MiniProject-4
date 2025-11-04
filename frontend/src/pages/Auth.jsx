// Auth page – Sign in and Sign up forms

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../api';

function Auth({ setCurrentUser }) {
  const [mode, setMode] = useState('signin');
  const [form, setForm] = useState({
    user_id: '',
    password: '',
    name: '',
    city: '',
    age: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (evt) => {
    const { name, value } = evt.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (evt) => {
    evt.preventDefault();
    setLoading(true);

    try {
      const endpoint =
        mode === 'signin'
          ? `${API_BASE_URL}/auth/signin`
          : `${API_BASE_URL}/auth/signup`;

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      const data = await res.json();
      if (!data.success) {
        alert(data.message || 'Authentication error');
      } else {
        setCurrentUser(data.user);
        navigate('/');
      }
    } catch (err) {
      console.error('Auth error', err);
      alert('Network or server error.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>{mode === 'signin' ? 'Sign in' : 'Sign up'}</h2>

      <div className="button-row" style={{ marginBottom: '1rem' }}>
        <button
          type="button"
          className={mode === 'signin' ? 'primary' : ''}
          onClick={() => setMode('signin')}
        >
          Sign in
        </button>
        <button
          type="button"
          className={mode === 'signup' ? 'primary' : ''}
          onClick={() => setMode('signup')}
        >
          Sign up
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <label>
          User ID
          <input
            type="text"
            name="user_id"
            value={form.user_id}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
          />
        </label>

        {mode === 'signup' && (
          <>
            <label>
              Name
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
              />
            </label>
            <div className="form-row-inline">
              <label>
                City
                <input
                  type="text"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                />
              </label>
              <label>
                Age
                <input
                  type="text"
                  name="age"
                  value={form.age}
                  onChange={handleChange}
                />
              </label>
            </div>
          </>
        )}

        <button type="submit" className="primary" disabled={loading}>
          {loading
            ? 'Working...'
            : mode === 'signin'
            ? 'Sign in'
            : 'Create account'}
        </button>
      </form>
    </div>
  );
}

export default Auth;
