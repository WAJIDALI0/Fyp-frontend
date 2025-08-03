import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';

// Import images
import music from "./images/music-player.png";
import food from "./images/food-app.png";
import AI from "./images/Ai-app.png";
import design from "./images/design-app.png";
import ecommerce from "./images/Ecommerce-app.png";

// Project Data
const projects = [
  {
    title: "Music Player Mobile App",
    img: music,
    isFeatured: true,
  },
  {
    title: "Food Mobile App",
    img: food,
  },
  {
    title: "AI Image Generator Web App",
    img: AI,
  },
  {
    title: "Design Thought Website",
    img: design,
  },
  {
    title: "E-Commerce Website",
    img: ecommerce,
  },
];

const Portfolio = () => {
  return (
    <div style={{ backgroundColor: '#000', padding: '80px 0', minHeight: '100vh', color: 'white' }}>
      <Container>

        {/* Heading */}
        <div className="text-center mb-5">
          <small style={{
            textTransform: 'uppercase',
            letterSpacing: '2px',
            fontSize: '14px',
            color: '#00FFFF',
          }}>
            Our Portfolio
          </small>
          <h2 style={{
            fontWeight: '700',
            fontSize: '36px',
            marginTop: '10px'
          }}>
            Our Recent <span style={{ color: '#0d6efd' }}>Projects</span>
          </h2>
        </div>

        {/* Main Content */}
        <Row className="g-4 align-items-stretch">

          {/* Left Side - Featured Big Card */}
          <Col md={12} lg={6}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card style={{
                  backgroundColor: '#1a1a1a',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  border: '1px solid #333',
                  color: 'white',
                  cursor: 'pointer',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
                  height: '100%',
                }}>
                  <Card.Img
                    variant="top"
                    src={projects[0].img}
                    alt={projects[0].title}
                    style={{
                      height: '100%',
                      maxHeight: '600px',
                      objectFit: 'cover',
                      borderTopLeftRadius: '16px',
                      borderTopRightRadius: '16px',
                    }}
                  />
                  <Card.Body className="text-center">
                    <Card.Title style={{
                      fontSize: '22px',
                      marginTop: '10px',
                      fontWeight: '600',
                    }}>
                      {projects[0].title}
                    </Card.Title>
                  </Card.Body>
                </Card>
              </motion.div>
            </motion.div>
          </Col>

          {/* Right Side - 4 Small Cards */}
          <Col md={12} lg={6}>
            <Row className="g-4">
              {projects.slice(1).map((project, index) => (
                <Col xs={12} md={6} key={index}>
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, delay: index * 0.2 }}
                    viewport={{ once: true }}
                  >
                    <motion.div
                      whileHover={{ scale: 1.03 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Card style={{
                        backgroundColor: '#1a1a1a',
                        borderRadius: '16px',
                        overflow: 'hidden',
                        border: '1px solid #333',
                        color: 'white',
                        cursor: 'pointer',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
                        height: '100%',
                      }}>
                        <Card.Img
                          variant="top"
                          src={project.img}
                          alt={project.title}
                          style={{
                            height: '200px',
                            objectFit: 'cover',
                            borderTopLeftRadius: '16px',
                            borderTopRightRadius: '16px',
                          }}
                        />
                        <Card.Body className="text-center">
                          <Card.Title style={{
                            fontSize: '18px',
                            marginTop: '10px',
                            fontWeight: '500',
                          }}>
                            {project.title}
                          </Card.Title>
                        </Card.Body>
                      </Card>
                    </motion.div>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </Col>

        </Row>

      </Container>
    </div>
  );
};

export default Portfolio;
