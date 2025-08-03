import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import team from "./images/team-meeting.png";

export default function AboutSection() {
  return (
    <section
      className="py-5 bg-black text-white"
      style={{ overflowX: 'hidden' }}
    >
      <style>
        {`
          /* Prevent unwanted scrollbars */
          body {
            overflow-x: hidden;
          }

          /* Enhance animation behavior */
          [data-aos] {
            backface-visibility: hidden;
            will-change: transform, opacity;
          }

          /* Responsive adjustments */
          .about-image {
            max-width: 100%;
            height: auto;
          }

          .about-button-group {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
          }

          @media (max-width: 576px) {
            .about-button-group {
              flex-direction: column;
              align-items: stretch;
            }

            .about-button-group .btn {
              width: 100%;
            }
          }
        `}
      </style>

      <Container>
        <Row className="align-items-center">
          {/* Left Column: Text and Buttons */}
          <Col md={6} data-aos="fade-right">
            <p className="text-primary mb-2 fw-semibold">ABOUT US</p>
            <h2 className="display-5 fw-bold mb-3">
              WHERE <span className="text-info">CREATIVITY</span> MEETS TECHNOLOGY
            </h2>
            <p className="mb-4 text-light">
              So with us, you can easily launch your first milestone, and start
              seeing actionable insights, all within the same day.
            </p>
            <div className="about-button-group">
              <Button variant="primary" size="lg">About us</Button>
              <Button variant="info" size="lg">Get to know us more now!</Button>
            </div>
          </Col>

          {/* Right Column: Image */}
          <Col md={6} className="text-center mt-4 mt-md-0" data-aos="fade-left">
            <img
              src={team}
              alt="Team Meeting"
              className="img-fluid rounded shadow about-image"
              style={{ maxHeight: '400px', objectFit: 'cover' }}
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
}
