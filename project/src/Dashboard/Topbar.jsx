import React from 'react';
import { Navbar, Nav, Image, Container } from 'react-bootstrap';
import { FaBell, FaUser } from 'react-icons/fa';

const Topbar = ({ profileImage }) => {
  return (
    <Navbar
      bg="white"
      className="shadow-sm px-3 sticky-top"
      style={{ zIndex: 1000 }}
    >
      <Container fluid className="d-flex justify-content-between align-items-center">
        {/* Brand Title */}
        <Navbar.Brand href="/" className="fw-bold fs-5 mb-0">
          Freelancer Dashboard
        </Navbar.Brand>

        {/* Notification and Profile (Always visible, no collapse) */}
        <Nav className="d-flex align-items-center gap-3 flex-row">
          {/* Notification */}
          <Nav.Link href="#notifications" className="d-flex align-items-center text-dark p-0">
            <FaBell size={20} className="me-2" />
            <span className="d-none d-sm-inline">Notifications</span>
          </Nav.Link>

          {/* Profile Image or Icon */}
          <Nav.Link href="#profile" className="p-0">
            {profileImage ? (
              <Image
                src={profileImage}
                roundedCircle
                style={{
                  width: '36px',
                  height: '36px',
                  objectFit: 'cover',
                  border: '2px solid #dee2e6',
                }}
              />
            ) : (
              <div
                className="rounded-circle bg-light d-flex justify-content-center align-items-center"
                style={{
                  width: '36px',
                  height: '36px',
                  border: '2px solid #dee2e6',
                }}
              >
                <FaUser className="text-muted" />
              </div>
            )}
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
};

export default Topbar;
