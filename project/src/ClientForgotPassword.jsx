import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function ClientForgotPassword() {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error('Please enter your email address');
      return;
    }

    // You can add email format validation if you want:
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    // TODO: Send password reset email logic here
    toast.success('Password reset link sent to your email!');

    // Optional: redirect or clear form after delay
    setTimeout(() => {
      navigate('/client-login');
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
            href="/client-login"
            style={{ color: '#4dd0e1', fontWeight: '600', cursor: 'pointer' }}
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

export default ClientForgotPassword;
