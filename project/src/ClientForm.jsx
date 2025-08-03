import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

function ClientForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    companyName: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value, role: 'admin' }));
  };

  const validateFields = () => {
    if (!formData.firstName.trim() || !formData.lastName.trim()) {
      toast.error('First and Last names are required.');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error('Please enter a valid email address.');
      return false;
    }
    if (formData.password.length < 6) {
      toast.error('Password should be at least 6 characters.');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match!');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!validateFields()) return;

  setIsSubmitting(true);

  try {
    const response = await axios.post('http://localhost:5000/api/clients/register', formData);
    toast.success('🎉 Account created successfully! Redirecting...');
    setTimeout(() => {
      navigate('/client-login');
    }, 2000);
  } catch (error) {
    toast.error(error.response?.data?.message || '❌ Registration failed. Please try again.');
  } finally {
    setIsSubmitting(false);
  }
};


  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 bg-dark" style={{ padding: '1rem' }}>
      <div className="card p-4 shadow-lg" style={{ maxWidth: '500px', width: '100%', borderRadius: '1rem', backgroundColor: '#121212' }}>
        <h3 className="mb-4 text-center text-success">Client Sign Up</h3>
        <form onSubmit={handleSubmit}>
          <div className="row g-3 mb-3">
            <div className="col">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                className="form-control bg-secondary text-light border-0"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col">
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                className="form-control bg-secondary text-light border-0"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="form-control mb-3 bg-secondary text-light border-0"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <div className="position-relative mb-3">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Password"
              className="form-control bg-secondary text-light border-0 pe-5"
              value={formData.password}
              onChange={handleChange}
              required
            />
            <span
              onClick={togglePasswordVisibility}
              style={{ position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: 'white' }}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <div className="position-relative mb-3">
            <input
              type={showPassword ? 'text' : 'password'}
              name="confirmPassword"
              placeholder="Confirm Password"
              className="form-control bg-secondary text-light border-0 pe-5"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
            <span
              onClick={togglePasswordVisibility}
              style={{ position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: 'white' }}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <input
            type="text"
            name="companyName"
            placeholder="Company Name (Optional)"
            className="form-control mb-4 bg-secondary text-light border-0"
            value={formData.companyName}
            onChange={handleChange}
          />

          <button
            type="submit"
            className="btn btn-success w-100 rounded-pill py-2 fw-semibold fs-5"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Creating Account...' : 'Create Client Account'}
          </button>
        </form>

        <p className="text-center mt-4 text-light">
          Already have an account?{' '}
          <Link to="/client-login" className="text-success fw-semibold">
            Log In as Client
          </Link>
        </p>
      </div>

      <ToastContainer position="top-center" />
    </div>
  );
}

export default ClientForm;
