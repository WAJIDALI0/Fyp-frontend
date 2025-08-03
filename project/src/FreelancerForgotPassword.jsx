import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function FreelancerForgotPassword() {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error('Please enter your email address');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error('Invalid email format');
      return;
    }

    // TODO: Send reset link (API call can go here)
    toast.success('Reset link sent! Please check your email.');

    setTimeout(() => {
      navigate('/freelancer-login');
    }, 2500);
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center min-vh-100"
      style={{ backgroundColor: '#1e1e1e', padding: '1rem' }}
    >
      <ToastContainer position="top-right" />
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
          Forgot Password
        </h3>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your email"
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
            Send Reset Link
          </button>
        </form>
        <p className="text-center" style={{ color: '#4dd0e1' }}>
          Remember your password?{' '}
          <a
            href="/freelancer-login"
            style={{ color: '#4dd0e1', fontWeight: '600' }}
          >
            Login
          </a>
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

export default FreelancerForgotPassword;
