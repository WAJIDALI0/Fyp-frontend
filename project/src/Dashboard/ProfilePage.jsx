// ProfilePage.js
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import Sidebar from './SidebarNavigation';
import Topbar from './Topbar';
import FreelancerProfile from './FreelancerProfile';

const ProfilePage = ({ profileImage, setProfileImage }) => {
  return (
    <Container fluid className="dashboard-container">
      <Row className="h-100 g-0">
        <Col xs={12} md={2} className="sidebar-bg p-0">
          <Sidebar />
        </Col>
        <Col xs={12} md={10} className="d-flex flex-column">
          <Topbar profileImage={profileImage} />
          <div className="content-area flex-grow-1 overflow-auto p-3">
            <h2 className="mb-4 fw-semibold">My Profile</h2>
            <FreelancerProfile setProfileImage={setProfileImage} />
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default ProfilePage;
