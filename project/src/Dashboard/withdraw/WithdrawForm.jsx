// WithdrawForm.js
import React, { useState } from 'react';
import { Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
import { motion } from 'framer-motion';

const WithdrawForm = ({ methodName, currency, fee }) => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [number, setNumber] = useState('');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSendCode = () => {
    if (name && number) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setStep(2);
      }, 1000);
    }
  };

  const handleVerify = () => {
    if (code === '1234') {
      setSuccess(true);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="p-4 m-4 shadow-sm rounded-4">
        <h4>Withdraw with {methodName}</h4>
        <p className="text-muted">Withdrawal Fee: {currency} {fee}</p>

        {success ? (
          <Alert variant="success">Withdrawal request submitted successfully!</Alert>
        ) : (
          <Form>
            {step === 1 && (
              <>
                <Form.Group className="mb-3">
                  <Form.Label>Account Holder Name</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="e.g., Ali Raza"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>{methodName} Number</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="e.g., 03001234567"
                    value={number}
                    onChange={(e) => setNumber(e.target.value)}
                  />
                </Form.Group>
                <Button
                  variant="success"
                  onClick={handleSendCode}
                  disabled={!name || !number || loading}
                >
                  {loading ? <Spinner animation="border" size="sm" /> : 'Send Verification Code'}
                </Button>
              </>
            )}

            {step === 2 && (
              <>
                <Form.Group className="mb-3">
                  <Form.Label>Enter Verification Code</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter the code sent to your number"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                  />
                </Form.Group>
                <Button
                  variant="success"
                  onClick={handleVerify}
                  disabled={!code}
                >
                  Confirm Withdrawal
                </Button>
              </>
            )}
          </Form>
        )}
      </Card>
    </motion.div>
  );
};

export default WithdrawForm;


