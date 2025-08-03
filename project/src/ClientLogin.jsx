import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Eye, EyeOff } from 'lucide-react';

function ClientLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validateEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

 const handleSubmit = async (e) => {
  e.preventDefault();

  if (!email.trim() || !validateEmail(email)) {
    toast.error('Please enter a valid email address.', { position: 'top-center' });
    return;
  }

  if (!password.trim()) {
    toast.error('Password is required.', { position: 'top-center' });
    return;
  }

  setLoading(true);
  try {
    const res = await axios.post('http://localhost:5000/api/clients/login', { email, password });
    console.log(res);

    const { token, client } = res.data;

    localStorage.setItem('token', token);
    localStorage.setItem('client', JSON.stringify(client));
    localStorage.setItem('role', 'client');  // For role-based protection

    toast.success('Login successful! Redirecting...', { position: 'top-center' });
    navigate('/client-dashboard');
  } catch (err) {
    toast.error(err.response?.data?.message || 'Login failed. Please try again.', {
      position: 'top-center',
    });
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 bg-dark" style={{ padding: '1rem' }}>
      <div className="card p-4 shadow-lg" style={{ maxWidth: '400px', width: '100%', borderRadius: '1rem', backgroundColor: '#121212' }}>
        <h3 className="mb-4 text-center text-success">Client Login</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            className="form-control mb-3 bg-secondary text-light border-0"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
          />

          <div className="input-group mb-3">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              className="form-control bg-secondary text-light border-0"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
            />
            <button
              type="button"
              className="btn btn-outline-light"
              onClick={() => setShowPassword((prev) => !prev)}
              tabIndex={-1}
              disabled={loading}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <button
            type="submit"
            className="btn btn-success w-100 rounded-pill py-2 fw-semibold fs-5 mb-2"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="text-center text-light mb-2">
          <Link to="/client-forgot-password" className="text-warning fw-semibold">
            Forgot Password?
          </Link>
        </p>

        <p className="text-center text-light">
          Don't have an account?{' '}
          <Link to="/client-signup" className="text-success fw-semibold">
            Sign Up as Client
          </Link>
        </p>
      </div>
      <ToastContainer />
    </div>
  );
}

export default ClientLogin;
