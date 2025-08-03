import React, { useState } from 'react';
import { Card, Form, Button, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const WithdrawPayoneer = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ payoneerEmail: '', code: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleVerify = () => {
    alert('Verification code sent to Payoneer email.');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Payoneer withdrawal request submitted.');
  };

  return (
    <Card className="p-5 shadow-lg border-0 rounded-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold text-primary mb-0">Withdraw with Payoneer</h3>
        <Button variant="outline-secondary" onClick={() => navigate(-1)}>
          ← Back
        </Button>
      </div>

      <p className="text-muted mb-4">
        Enter your Payoneer registered email to receive your withdrawal.
      </p>

      <Form onSubmit={handleSubmit}>
        <Row className="gy-4">
          <Col md={12}>
            <Form.Group>
              <Form.Label className="fw-semibold">Payoneer Registered Email</Form.Label>
              <Form.Control
                name="payoneerEmail"
                type="email"
                value={form.payoneerEmail}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
            </Form.Group>
          </Col>

          <Col xs={12} md={4}>
            <Button
              variant="outline-primary"
              className="w-100"
              onClick={handleVerify}
            >
              Send Code
            </Button>
          </Col>

          <Col xs={12} md={8}>
            <Form.Group>
              <Form.Label className="fw-semibold">Verification Code</Form.Label>
              <Form.Control
                name="code"
                placeholder="Enter code"
                value={form.code}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>
        </Row>

        <div className="text-end mt-4">
          <Button variant="success" type="submit" size="lg" className="px-4">
            Submit Withdrawal
          </Button>
        </div>
      </Form>
    </Card>
  );
};

export default WithdrawPayoneer;
