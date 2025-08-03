import React, { useState } from 'react';
import { Card, Form, Button, Row, Col, Image } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import easypaisaLogo from '../../images/easypaisa.png'; // Place your image in this path

const WithdrawEasyPaisa = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', number: '', code: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleVerify = () => {
    alert('Verification code sent to EasyPaisa number.');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('EasyPaisa withdrawal request submitted.');
  };

  return (
    <Card className="p-5 shadow-lg border-0 rounded-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex align-items-center">
          <Image
            src={easypaisaLogo}
            alt="EasyPaisa"
            height={40}
            className="me-3"
          />
          <h3 className="fw-bold text-success mb-0">Withdraw with EasyPaisa</h3>
        </div>
        <Button variant="outline-secondary" onClick={() => navigate(-1)}>
          ← Back
        </Button>
      </div>

      <p className="text-muted">
        Transfer funds quickly to your EasyPaisa mobile wallet.
      </p>

      <Form onSubmit={handleSubmit}>
        <Row className="gy-3">
          <Col md={6}>
            <Form.Group>
              <Form.Label className="fw-semibold">Account Holder Name</Form.Label>
              <Form.Control
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group>
              <Form.Label className="fw-semibold">Mobile Number</Form.Label>
              <Form.Control
                name="number"
                placeholder="03XXXXXXXXX"
                value={form.number}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>

          <Col md={4}>
            <Button
              variant="outline-primary"
              className="w-100 mt-3"
              onClick={handleVerify}
            >
              Send Code
            </Button>
          </Col>

          <Col md={8}>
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

export default WithdrawEasyPaisa;
