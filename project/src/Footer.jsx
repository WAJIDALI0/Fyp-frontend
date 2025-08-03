import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaTwitter, FaLinkedinIn, FaGithub } from 'react-icons/fa';
import Mylogo from "./images/techhubgb.png";
export default function Footer() {
  return (
    <footer className="bg-dark text-white pt-5 pb-3" style={{ background: 'linear-gradient(to bottom, #1a2a33, #0f1114)' }}>
      <Container>
        <Row className="mb-4">
          {/* Logo */}
          <Col md={3} className="mb-3">
            <img src={Mylogo} alt="Tech Hub GB" style={{ height: '40px' }} />
          </Col>

           {/* Navigation Links 1 */}
           <Col md={3} className="mb-3">
            <p className="mb-1">
              <a href="#" className="text-white text-decoration-none">Project</a>
            </p>
            <p className="mb-1">
              <a href="#" className="text-white text-decoration-none">About us</a>
            </p>
            <p className="mb-1">
              <a href="#" className="text-white text-decoration-none">Contact us</a>
            </p>
          </Col>

          {/* Navigation Links 2 */}
          <Col md={3} className="mb-3">
            <p className="mb-1">
              <a href="#" className="text-white text-decoration-none">Terms of Service</a>
            </p>
            <p className="mb-1">
              <a href="#" className="text-white text-decoration-none">Privacy Policy</a>
            </p>
            <p className="mb-1">
              <a href="#" className="text-white text-decoration-none">Responsible Disclosure Policy</a>
            </p>
          </Col>

          {/* Social Media Icons */}
          <Col md={3} className="mb-3 d-flex align-items-start justify-content-md-end gap-3">
            <a href="#" className="text-info fs-5"><FaTwitter /></a>
            <a href="#" className="text-info fs-5"><FaLinkedinIn /></a>
            <a href="#" className="text-info fs-5"><FaGithub /></a>
          </Col>
        </Row>

        {/* Footer Bottom */}
        <Row>
          <Col className="text-center">
            <hr style={{ borderColor: '#fff' }} />
            <small>&copy; Tariq-Usama@2025</small>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}