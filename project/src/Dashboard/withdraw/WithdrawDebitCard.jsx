import React, { useState } from 'react';
import { Card, Form, Button, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const WithdrawDebitCard = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    bankName: '',
    accountHolder: '',
    cardNumber: '',
    cvv: '',
    expiryDate: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Debit Card withdrawal requested.');
  };

  return (
    <Card className="p-5 shadow-lg border-0 rounded-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold text-success mb-0">Withdraw to Debit Card</h3>
        <Button variant="outline-secondary" onClick={() => navigate(-1)}>
          ← Back
        </Button>
      </div>

      <p className="text-muted">Securely transfer your balance to your bank debit card.</p>

      <Form onSubmit={handleSubmit}>
        <Row className="gy-3">
          <Col md={6}>
            <Form.Group>
              <Form.Label className="fw-semibold">Bank Name</Form.Label>
              <Form.Control
                name="bankName"
                placeholder="e.g., HBL, UBL"
                value={form.bankName}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group>
              <Form.Label className="fw-semibold">Account Holder Name</Form.Label>
              <Form.Control
                name="accountHolder"
                placeholder="Full Name"
                value={form.accountHolder}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>

          <Col md={8}>
            <Form.Group>
              <Form.Label className="fw-semibold">Card Number</Form.Label>
              <Form.Control
                name="cardNumber"
                placeholder="XXXX-XXXX-XXXX-XXXX"
                value={form.cardNumber}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>

          <Col md={2}>
            <Form.Group>
              <Form.Label className="fw-semibold">CVV</Form.Label>
              <Form.Control
                name="cvv"
                type="password"
                maxLength={3}
                placeholder="123"
                value={form.cvv}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>

          <Col md={2}>
            <Form.Group>
              <Form.Label className="fw-semibold">Expiry</Form.Label>
              <Form.Control
                name="expiryDate"
                type="month"
                value={form.expiryDate}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>
        </Row>

        <div className="text-end mt-4">
          <Button variant="success" size="lg" type="submit" className="px-4">
            Submit Withdrawal
          </Button>
        </div>
      </Form>
    </Card>
  );
};

export default WithdrawDebitCard;
