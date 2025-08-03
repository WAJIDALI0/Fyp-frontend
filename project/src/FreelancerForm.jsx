import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios'; // <-- Add this at the top if not already imported



function FreelancerForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    skills: '',
    experience: '',
    portfolio: '',
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };


const handleSubmit = async (e) => {
  e.preventDefault();

  if (formData.password !== formData.confirmPassword) {
    return alert("Passwords do not match");
  }

  try {
    const response = await axios.post('http://localhost:5000/api/freelancers/register', formData);
    console.log('Freelancer registered:', response.data);
    alert('🎉 Freelancer account created successfully!');
    navigate('/freelancer-login');
  } catch (error) {
    console.error('Error registering freelancer:', error);
    alert(error.response?.data?.message || '❌ Failed to register. Try again.');
  }
};


  return (
    <div
      className="d-flex align-items-center justify-content-center min-vh-100"
      style={{ backgroundColor: 'rgba(0, 0, 0, 1)', padding: '1rem' }}
    >
      <div
        className="card p-5 shadow-lg"
        style={{
          maxWidth: '500px',
          width: '100%',
          borderRadius: '1rem',
          backgroundColor: 'rgba(31, 41, 55, 1)',
        }}
      >
        <h3 className="mb-4 text-center text-white fw-bold">Freelancer Sign Up</h3>
        <form onSubmit={handleSubmit}>
          <div className="row mb-4">
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              className="form-control col me-2 bg-transparent text-white border border-secondary rounded-pill px-4 py-2"
              value={formData.firstName}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              className="form-control col bg-transparent text-white border border-secondary rounded-pill px-4 py-2"
              value={formData.lastName}
              onChange={handleChange}
              required
            />
          </div>
          <input
            type="email"
            name="email"
            placeholder="Email address (e.g. you@example.com)"
            className="form-control mb-4 bg-transparent text-white border border-secondary rounded-pill px-4 py-2"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="form-control mb-4 bg-transparent text-white border border-secondary rounded-pill px-4 py-2"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            className="form-control mb-4 bg-transparent text-white border border-secondary rounded-pill px-4 py-2"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="skills"
            placeholder="Skills (e.g. Web Developer, Graphic Designer)"
            className="form-control mb-4 bg-transparent text-white border border-secondary rounded-pill px-4 py-2"
            value={formData.skills}
            onChange={handleChange}
          />
          <input
            type="text"
            name="experience"
            placeholder="Experience (e.g. 3 years)"
            className="form-control mb-4 bg-transparent text-white border border-secondary rounded-pill px-4 py-2"
            value={formData.experience}
            onChange={handleChange}
          />
          <input
            type="text"
            name="portfolio"
            placeholder="Portfolio URL"
            className="form-control mb-4 bg-transparent text-white border border-secondary rounded-pill px-4 py-2"
            value={formData.portfolio}
            onChange={handleChange}
          />
          <button
            type="submit"
            className="btn btn-primary w-100 rounded-pill py-2 fw-semibold fs-5 shadow"
            style={{ letterSpacing: '0.05em' }}
          >
            Create Freelancer Account
          </button>
        </form>
        <p className="text-center text-white mt-4">
          Already have an account?{' '}
          <Link to="/freelancer-login" className="text-info fw-semibold">
            Log In as Freelancer
          </Link>
        </p>

        <style>{`
          input::placeholder {
            color: #b0becd !important;
            opacity: 1 !important;
            font-style: italic;
          }
        `}</style>
      </div>
    </div>
  );
}

export default FreelancerForm;
