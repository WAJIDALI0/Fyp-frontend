import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const DashboardLayout = () => (
  <Container fluid>
    <Row>
      <Col md={2}>
        {/* Sidebar Component */}
      </Col>
      <Col md={10}>
        {/* Topbar Component */}
        {/* Main Content */}
      </Col>
    </Row>
  </Container>
);

export default DashboardLayout;
