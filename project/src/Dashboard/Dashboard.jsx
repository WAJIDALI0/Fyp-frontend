import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from './SidebarNavigation';
import Topbar from './Topbar';
import Analytics from './AnalyticsSection';
import ProjectList from './ProjectList';
import BalanceOverview from './BalanceOverview';
import RecentTransactions from './RecentTransactions';
import ActivityFeed from './ActivityFeed';
import { Container, Row, Col, Card, Button, Modal, Dropdown } from 'react-bootstrap';
import { motion } from 'framer-motion';
import './Dashboard.css';

const Dashboard = ({ role }) => {
  const [showModal, setShowModal] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState(null);
  const navigate = useNavigate();

  const handleGetPaidClick = () => setShowModal(true);
  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedMethod(null);
  };

  const handleConfirm = () => {
    if (selectedMethod) {
      navigate(`/withdraw/${selectedMethod}`);
      handleCloseModal();
    }
  };

  return (
    <Container fluid className="dashboard-container">
      <Row className="h-100 g-0">
        <Col xs={12} md={2} className="sidebar-bg p-0">
          <Sidebar onGetPaidClick={handleGetPaidClick} />
        </Col>

        <Col xs={12} md={10} className="d-flex flex-column">
          <Topbar />
          <div className="content-area flex-grow-1 overflow-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="mb-4 fw-semibold">
                {role === 'client' ? 'Client Dashboard' : 'Freelancer Dashboard'}
              </h2>

              <Row className="g-3">
                <Col xs={12} lg={6}><BalanceOverview /></Col>
                <Col xs={12} lg={6}><Analytics /></Col>
                <Col xs={12}><ProjectList /></Col>
              </Row>

              {role === 'freelancer' && (
                <Row className="g-3 mt-3">
                  <Col xs={12} lg={6}><RecentTransactions /></Col>
                  <Col xs={12} lg={6}><ActivityFeed /></Col>
                </Row>
              )}
            </motion.div>
          </div>
        </Col>
      </Row>

      {/* Withdraw Modal */}
      <Modal show={showModal} onHide={handleCloseModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>Withdraw Funds</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Your available balance is <strong>$0.00</strong>.</p>
          <Dropdown onSelect={(val) => setSelectedMethod(val)} className="mb-3">
            <Dropdown.Toggle variant="outline-success">
              {selectedMethod ? selectedMethod.toUpperCase() : 'Select Withdrawal Method'}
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
            disabled={!selectedMethod}
            className="w-100"
            onClick={handleConfirm}
          >
            Confirm Withdrawal
          </Button>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default Dashboard;
