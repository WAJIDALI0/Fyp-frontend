import React, { useState } from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Briefcase, Laptop } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [role, setRole] = useState('');
  const navigate = useNavigate();

  const handleSelect = (selectedRole) => {
    setRole(selectedRole);
  };

  const handleSubmit = () => {
    if (role === 'client') {
      navigate('/client-login');    // Redirect to client login page
    } else if (role === 'freelancer') {
      navigate('/freelancer-login'); // Redirect to freelancer login page
    }
  };

  const roles = [
    {
      type: 'client',
      label: "I'm a client, hiring for a project",
      icon: <Briefcase size={32} />,
    },
    {
      type: 'freelancer',
      label: "I'm a freelancer, looking for work",
      icon: <Laptop size={32} />,
    },
  ];

  return (
    <Container className="d-flex flex-column align-items-center justify-content-center min-vh-100">
      <h2 className="mb-4 fw-bold text-center">Join as a client or freelancer</h2>
      <Row className="mb-4">
        {roles.map((r) => (
          <Col xs={12} md={6} className="mb-3" key={r.type}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="h-100 w-100"
            >
              <Card
                onClick={() => handleSelect(r.type)}
                className={`text-center shadow-sm p-3 rounded-4 border-2 ${
                  role === r.type ? 'border-success bg-light' : 'border-light'
                }`}
                style={{ cursor: 'pointer', transition: '0.3s' }}
              >
                <div className="mb-2">{r.icon}</div>
                {/* Reduced font size here */}
                <Card.Text className="fs-6 fw-medium">
                  {r.label}
                </Card.Text>
                <div
                  className={`radio-indicator mt-3 rounded-circle mx-auto border ${
                    role === r.type ? 'bg-success border-success' : 'border-secondary'
                  }`}
                  style={{
                    width: '20px',
                    height: '20px',
                    transition: '0.3s',
                  }}
                />
              </Card>
            </motion.div>
          </Col>
        ))}
      </Row>

      <Button
        variant="success"
        disabled={!role}
        className="px-4 py-2 rounded-pill mb-3"
        onClick={handleSubmit}
      >
        Create Account
      </Button>
    </Container>
  );
};

export default Login;
