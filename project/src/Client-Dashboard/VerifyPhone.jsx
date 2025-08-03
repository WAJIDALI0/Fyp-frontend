import React, { useState } from 'react';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';

const VerifyPhone = () => {
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [verified, setVerified] = useState(false);

  const sendOTP = () => {
    if (!phone) return;
    setOtpSent(true);
  };

  const verifyOTP = () => {
    if (otp === '123456') {
      setVerified(true);
    }
  };

  return (
    <Container className="py-5 d-flex justify-content-center">
      <Card className="p-4 shadow rounded-4" style={{ width: '100%', maxWidth: '500px' }}>
        <h4 className="text-center mb-4">Verify Phone Number</h4>

        {verified ? (
          <Alert variant="success">Your phone number has been verified!</Alert>
        ) : (
          <>
            <Form.Group className="mb-3">
              <Form.Label>Phone Number</Form.Label>
              <Form.Control
                type="tel"
                placeholder="Enter phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                disabled={otpSent}
              />
            </Form.Group>

            {!otpSent ? (
              <Button variant="primary" onClick={sendOTP} disabled={!phone}>
                Send OTP
              </Button>
            ) : (
              <>
                <Form.Group className="mt-4 mb-3">
                  <Form.Label>Enter OTP</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="6-digit code"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    maxLength={6}
                  />
                </Form.Group>
                <Button variant="success" onClick={verifyOTP} disabled={otp.length !== 6}>
                  Verify
                </Button>
              </>
            )}
          </>
        )}
      </Card>
    </Container>
  );
};

export default VerifyPhone;
