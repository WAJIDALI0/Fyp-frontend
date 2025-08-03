import React, { useEffect } from "react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import {
  FaPaintBrush,
  FaPenNib,
  FaVideo,
  FaCode,
  FaSearch,
  FaBullhorn,
  FaMobileAlt,
  FaServer,
} from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

const services = [
  { icon: <FaPaintBrush size={40} />, title: "UI/UX Design", desc: "We create user-centered interfaces that are both visually appealing and easy to navigate." },
  { icon: <FaPenNib size={40} />, title: "Graphic Design", desc: "Visually compelling designs for your brand essence, logos, and marketing materials." },
  { icon: <FaVideo size={40} />, title: "Video Editing", desc: "Transform footage into polished, engaging videos with clear storytelling." },
  { icon: <FaCode size={40} />, title: "Web Development", desc: "Responsive, high-performing websites tailored to your needs." },
  { icon: <FaSearch size={40} />, title: "SEO & Content Writing", desc: "Boost visibility with optimized content and strategic writing." },
  { icon: <FaBullhorn size={40} />, title: "Digital Marketing", desc: "Targeted campaigns across channels to boost engagement and conversions." },
  { icon: <FaMobileAlt size={40} />, title: "Mobile Development", desc: "User-friendly, high-performance mobile apps for iOS and Android." },
  { icon: <FaServer size={40} />, title: "Dev Ops", desc: "Automated, scalable deployment processes for seamless operations." },
];

export default function ServicesSection() {
  useEffect(() => {
    AOS.init({ once: true, duration: 800 });
  }, []);

  return (
    <section className="bg-black text-white py-5">
      <Container>
        <div className="text-center mb-5">
          <h6 className="text-uppercase ">What We Do</h6>
          <h2 className="fw-bold">
            Our <span className="text-primary">Services</span>
          </h2>
          <p className="text-light mx-auto" style={{ maxWidth: "600px" }}>
            We create winning ideas to ignite the most distinctive campaigns in sports. Like no other, we know how to find the sweet spots between brands.
          </p>
        </div>
        <Row className="g-4">
          {services.map((service, index) => (
            <Col key={index} xs={12} sm={6} lg={3} data-aos="fade-up" data-aos-delay={index * 100}>
              <Card className="bg-dark text-white border border-secondary border-opacity-50 h-100 shadow-sm rounded-4">
                <Card.Body className="d-flex flex-column text-center align-items-center">
                  <div className="text-primary mb-3">{service.icon}</div>
                  <Card.Title className="fw-semibold">{service.title}</Card.Title>
                  <Card.Text className="text-light small mb-4">{service.desc}</Card.Text>
                  <Button variant="outline-primary" size="sm" className="mt-auto rounded-pill px-4">
                    View Details
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
