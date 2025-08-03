import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function FreelancerLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error('Email and password are required');
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/api/freelancers/login', {
        email,
        password,
      });

      const { token, freelancer } = res.data;

      localStorage.setItem('token', token);
      localStorage.setItem('freelancer', JSON.stringify(freelancer));
      localStorage.setItem('role', 'freelancer');

      toast.success('Login successful! Redirecting...');
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed. Try again.');
    }
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center min-vh-100"
      style={{ backgroundColor: '#1e1e1e', padding: '1rem' }}
    >
      <ToastContainer />
      <div
        className="card p-4 shadow-lg"
        style={{
          maxWidth: '400px',
          width: '100%',
          borderRadius: '1rem',
          backgroundColor: '#2c2f33',
        }}
      >
        <h3 className="mb-4 text-center" style={{ color: '#4dd0e1' }}>
          Freelancer Login
        </h3>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            className="form-control mb-3"
            style={{
              backgroundColor: '#23272a',
              color: '#4dd0e1',
              borderColor: '#4dd0e1',
            }}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="form-control mb-2"
            style={{
              backgroundColor: '#23272a',
              color: '#4dd0e1',
              borderColor: '#4dd0e1',
            }}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="text-end mb-3">
            <Link to="/freelancer-forgot-password" style={{ color: '#4dd0e1', fontSize: '0.9rem' }}>
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            className="btn w-100 rounded-pill py-2 mb-3"
            style={{
              backgroundColor: '#4dd0e1',
              color: '#1e1e1e',
              fontWeight: '600',
              fontSize: '1.1rem',
              letterSpacing: '0.05em',
              border: 'none',
            }}
          >
            Login
          </button>
        </form>

        <p className="text-center" style={{ color: '#4dd0e1' }}>
          Don't have an account?{' '}
          <Link to="/freelancer-signup" style={{ color: '#4dd0e1', fontWeight: '600' }}>
            Sign Up as Freelancer
          </Link>
        </p>

        <style>{`
          ::placeholder {
            color: white !important;
            opacity: 1;
          }
        `}</style>
      </div>
    </div>
  );
}

export default FreelancerLogin;
