import React, { useState } from 'react';
import { Container, Card, Form, Button, Alert, Row, Col, Image } from 'react-bootstrap';
import easypaisaImg from '../images/easypaisa.png';
import jazzcashImg from '../images/Jazzcash.png';

const BillingMethod = () => {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [saved, setSaved] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [otpError, setOtpError] = useState('');

  const [cardInfo, setCardInfo] = useState({
    name: '',
    number: '',
    expiry: '',
    cvc: '',
  });

  const [localInfo, setLocalInfo] = useState({
    accountName: '',
    phoneNumber: '',
  });

  const handleCardChange = (e) => {
    setCardInfo({ ...cardInfo, [e.target.name]: e.target.value });
  };

  const handleLocalChange = (e) => {
    setLocalInfo({ ...localInfo, [e.target.name]: e.target.value });
  };

  const generateOtp = () => {
    // For demo, generate a 6-digit OTP randomly
    return Math.floor(100000 + Math.random() * 900000).toString();
  };

  const sendOtp = () => {
    if (!localInfo.phoneNumber || localInfo.phoneNumber.length !== 11) {
      alert('Please enter a valid 11-digit phone number to receive OTP.');
      return false;
    }
    const newOtp = generateOtp();
    setOtp(newOtp);
    setOtpSent(true);
    setOtpError('');
    alert(`OTP sent to ${localInfo.phoneNumber}: ${newOtp}`); // Replace with real SMS API call
    return true;
  };

  const handleSave = () => {
    setSaved(false);
    if (paymentMethod === 'card') {
      // Here you can add validation & send card info to backend
      setSaved(true);
      setOtpSent(false);
    } else {
      // For easypaisa or jazzcash, send OTP first
      if (!otpSent) {
        const sent = sendOtp();
        if (!sent) return;
      } else {
        // OTP verification
        if (otpInput === otp) {
          setSaved(true);
          setOtpSent(false);
          setOtpInput('');
          setOtp('');
          setOtpError('');
        } else {
          setOtpError('Invalid OTP. Please try again.');
        }
      }
    }
  };

  // Style for selectable cards with transition & shadow
  const selectableCardStyle = {
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    borderRadius: '12px',
  };

  return (
    <Container className="py-5 d-flex justify-content-center">
      <Card
        className="p-4 shadow-lg rounded-4"
        style={{ width: '100%', maxWidth: '600px', backgroundColor: '#fefefe' }}
      >
        <h3 className="text-center mb-4 fw-bold" style={{ color: '#2c3e50' }}>
          Add Billing Method
        </h3>

        {saved && (
          <Alert
            variant="success"
            onClose={() => setSaved(false)}
            dismissible
            className="text-center"
          >
            Billing information saved successfully!
          </Alert>
        )}

        <Form>
          <Form.Group className="mb-4">
            <Form.Label className="fw-semibold fs-5">Choose Payment Method</Form.Label>
            <Row className="g-3">
              <Col md={4}>
                <Card
                  style={{
                    ...selectableCardStyle,
                    boxShadow:
                      paymentMethod === 'card'
                        ? '0 4px 12px rgba(40, 167, 69, 0.5)'
                        : '0 1px 5px rgba(0,0,0,0.1)',
                    border: paymentMethod === 'card' ? '2px solid #28a745' : '1px solid #ddd',
                    backgroundColor: paymentMethod === 'card' ? '#e8f5e9' : 'white',
                    padding: '18px 12px',
                  }}
                  onClick={() => {
                    setPaymentMethod('card');
                    setSaved(false);
                    setOtpSent(false);
                  }}
                >
                  <Form.Check
                    type="radio"
                    label="Card"
                    checked={paymentMethod === 'card'}
                    onChange={() => setPaymentMethod('card')}
                    className="fs-6"
                  />
                </Card>
              </Col>

              <Col md={4}>
                <Card
                  style={{
                    ...selectableCardStyle,
                    boxShadow:
                      paymentMethod === 'easypaisa'
                        ? '0 4px 12px rgba(40, 167, 69, 0.5)'
                        : '0 1px 5px rgba(0,0,0,0.1)',
                    border: paymentMethod === 'easypaisa' ? '2px solid #28a745' : '1px solid #ddd',
                    backgroundColor: paymentMethod === 'easypaisa' ? '#e8f5e9' : 'white',
                    padding: '18px 12px',
                  }}
                  onClick={() => {
                    setPaymentMethod('easypaisa');
                    setSaved(false);
                    setOtpSent(false);
                  }}
                  className="d-flex flex-column align-items-center"
                >
                  <Image src={easypaisaImg} alt="Easypaisa" height={45} className="mb-2" />
                  <Form.Check
                    type="radio"
                    label="Easypaisa"
                    checked={paymentMethod === 'easypaisa'}
                    onChange={() => setPaymentMethod('easypaisa')}
                    className="fs-6"
                  />
                </Card>
              </Col>

              <Col md={4}>
                <Card
                  style={{
                    ...selectableCardStyle,
                    boxShadow:
                      paymentMethod === 'jazzcash'
                        ? '0 4px 12px rgba(40, 167, 69, 0.5)'
                        : '0 1px 5px rgba(0,0,0,0.1)',
                    border: paymentMethod === 'jazzcash' ? '2px solid #28a745' : '1px solid #ddd',
                    backgroundColor: paymentMethod === 'jazzcash' ? '#e8f5e9' : 'white',
                    padding: '18px 12px',
                  }}
                  onClick={() => {
                    setPaymentMethod('jazzcash');
                    setSaved(false);
                    setOtpSent(false);
                  }}
                  className="d-flex flex-column align-items-center"
                >
                  <Image src={jazzcashImg} alt="JazzCash" height={45} className="mb-2" />
                  <Form.Check
                    type="radio"
                    label="JazzCash"
                    checked={paymentMethod === 'jazzcash'}
                    onChange={() => setPaymentMethod('jazzcash')}
                    className="fs-6"
                  />
                </Card>
              </Col>
            </Row>
          </Form.Group>

          {/* CARD METHOD */}
          {paymentMethod === 'card' && (
            <>
              <Form.Group className="mb-4">
                <Form.Label className="fw-semibold">Cardholder Name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  placeholder="Enter cardholder name"
                  value={cardInfo.name}
                  onChange={handleCardChange}
                  className="shadow-sm"
                />
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label className="fw-semibold">Card Number</Form.Label>
                <Form.Control
                  type="text"
                  name="number"
                  placeholder="1234 5678 9012 3456"
                  value={cardInfo.number}
                  onChange={handleCardChange}
                  maxLength={19}
                  className="shadow-sm"
                />
              </Form.Group>

              <Row className="mb-4">
                <Col>
                  <Form.Group>
                    <Form.Label className="fw-semibold">Expiry Date</Form.Label>
                    <Form.Control
                      type="text"
                      name="expiry"
                      placeholder="MM/YY"
                      value={cardInfo.expiry}
                      onChange={handleCardChange}
                      className="shadow-sm"
                    />
                  </Form.Group>
                </Col>
                <Col>
                  <Form.Group>
                    <Form.Label className="fw-semibold">CVC</Form.Label>
                    <Form.Control
                      type="text"
                      name="cvc"
                      placeholder="123"
                      value={cardInfo.cvc}
                      onChange={handleCardChange}
                      maxLength={4}
                      className="shadow-sm"
                    />
                  </Form.Group>
                </Col>
              </Row>
            </>
          )}

          {/* LOCAL METHODS */}
          {(paymentMethod === 'easypaisa' || paymentMethod === 'jazzcash') && (
            <>
              <Form.Group className="mb-4">
                <Form.Label className="fw-semibold">Account Holder Name</Form.Label>
                <Form.Control
                  type="text"
                  name="accountName"
                  placeholder="Enter account name"
                  value={localInfo.accountName}
                  onChange={handleLocalChange}
                  className="shadow-sm"
                  disabled={otpSent}
                />
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label className="fw-semibold">Phone Number (11 digits)</Form.Label>
                <Form.Control
                  type="tel"
                  name="phoneNumber"
                  placeholder="03XXXXXXXXX"
                  value={localInfo.phoneNumber}
                  onChange={handleLocalChange}
                  maxLength={11}
                  className="shadow-sm"
                  disabled={otpSent}
                />
              </Form.Group>

              {otpSent && (
                <Form.Group className="mb-4">
                  <Form.Label className="fw-semibold">Enter OTP</Form.Label>
                  <Form.Control
                    type="text"
                    name="otpInput"
                    placeholder="Enter OTP sent to your phone"
                    value={otpInput}
                    onChange={(e) => setOtpInput(e.target.value)}
                    maxLength={6}
                    className="shadow-sm"
                  />
                  {otpError && <small className="text-danger">{otpError}</small>}
                </Form.Group>
              )}
            </>
          )}

          <Button
            variant="success"
            type="button"
            onClick={handleSave}
            className="w-100 py-2 fw-semibold fs-5"
            style={{ borderRadius: '10px' }}
            active
          >
            {paymentMethod === 'card' ? 'Save Billing Info' : otpSent ? 'Verify OTP' : 'Send OTP'}
          </Button>
        </Form>
      </Card>
    </Container>
  );
};

export default BillingMethod;
