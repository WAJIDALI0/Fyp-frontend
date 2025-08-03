import React, { useState } from 'react';
import { Card, Button, Row, Col, Dropdown, Form } from 'react-bootstrap';

const PayoutSection = () => {
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [scheduleType, setScheduleType] = useState('Monthly');
  const [nextDate, setNextDate] = useState('');

  const handleSelect = (method) => setSelectedMethod(method);

  return (
    <Card className="p-4 shadow-sm rounded-4">
      <h5 className="fw-bold mb-3">Available Balance</h5>
      <h3 className="text-success fw-bold">$0.00</h3>
      <p className="text-muted">+ $0.00 pending</p>

      <hr className="my-4" />

      <Row>
        <Col md={6}>
          <h6 className="fw-bold">Withdrawal Schedule</h6>

          <Form.Group className="mb-3">
            <Form.Label>Frequency</Form.Label>
            <Form.Select value={scheduleType} onChange={(e) => setScheduleType(e.target.value)}>
              <option>Daily</option>
              <option>Weekly</option>
              <option>Monthly</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Next Withdrawal Date</Form.Label>
            <Form.Control
              type="date"
              value={nextDate}
              onChange={(e) => setNextDate(e.target.value)}
            />
          </Form.Group>

          <div className="text-muted">
            Scheduled: <strong>{scheduleType}</strong>{nextDate ? ` (Next: ${nextDate})` : ''}
          </div>
        </Col>

        <Col md={6}>
          <h6 className="fw-bold">Withdraw Method</h6>
          <Dropdown onSelect={handleSelect}>
            <Dropdown.Toggle variant="outline-success">
              {selectedMethod ? selectedMethod.toUpperCase() : "Select Method"}
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item eventKey="payoneer">Payoneer</Dropdown.Item>
              <Dropdown.Item eventKey="debitcard">Debit Card</Dropdown.Item>
              <Dropdown.Item eventKey="jazzcash">JazzCash</Dropdown.Item>
              <Dropdown.Item eventKey="easypaisa">EasyPaisa</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>

          <Button
            variant="success"
            className="mt-3"
            disabled={!selectedMethod}
          >
            Confirm Payment
          </Button>
        </Col>
      </Row>
    </Card>
  );
};

export default PayoutSection;
