import React from 'react';
import { Card, Row, Col } from 'react-bootstrap';

const Analytics = () => (
  <Row>
    <Col md={4}>
      <Card className="mb-4">
        <Card.Body>
          <Card.Title>Total Earnings</Card.Title>
          <Card.Text>$12,345</Card.Text>
        </Card.Body>
      </Card>
    </Col>
    <Col md={4}>
      <Card className="mb-4">
        <Card.Body>
          <Card.Title>Projects Completed</Card.Title>
          <Card.Text>24</Card.Text>
        </Card.Body>
      </Card>
    </Col>
    <Col md={4}>
      <Card className="mb-4">
        <Card.Body>
          <Card.Title>Client Satisfaction</Card.Title>
          <Card.Text>95%</Card.Text>
        </Card.Body>
      </Card>
    </Col>
  </Row>
);

export default Analytics;
