// same imports...
import React, { useState } from 'react';
import { Container, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import Globe from './images/globe-dark.png'; // World map image
import person1 from './images/person1.png'; // Replace with real avatars
import person2 from './images/person2.png';
import person3 from './images/person3.png';
import person4 from './images/person4.png';
const testimonials = [
  {
    name: 'Juan',
    country: 'Philippines',
    review:
      'Participating in the YSEALI Blue Economy Workshop was a transformative experience that empowered me to make a real impact in my community.',
    avatar: person1,
  },
  {
    name: 'Emily',
    country: 'USA',
    review: 'An incredible learning journey that expanded my vision of possibilities!',
    avatar: person2,
  },
  {
    name: 'Akira',
    country: 'Japan',
    review: 'A fantastic opportunity to connect, learn, and grow with global leaders!',
    avatar: person3,
  },
  {
    name: 'Lucas',
    country: 'Brazil',
    review: 'Absolutely transformative! Grateful for the friendships and inspiration gained.',
    avatar: person4,
  },
];

// Rough geographic avatar placement over the map
const avatarMapPositions = [
    { top: '42%', left: '38%' }, // Philippines
    { top: '35%', left: '43%' }, // USA
    { top: '40%', left: '60%' }, // Japan
    { top: '52%', left: '48%' }, // Brazil
  ];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div style={{ backgroundColor: '#000', padding: '80px 0', minHeight: '100vh', color: 'white' }}>
      <Container className="text-center">
        {/* Title */}
        <div className="mb-5">
          <small style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '14px', color: '#00FFFF' }}>
            Testimonials
          </small>
          <h2 style={{ fontWeight: '700', fontSize: '36px', marginTop: '10px' }}>
            Our Happy <span style={{ color: '#0d6efd' }}>Clients</span>
          </h2>
        </div>

        {/* Map Container with Avatars Positioned Absolutely */}
        <div
          style={{
            position: 'relative',
            backgroundImage: `url(${Globe})`,
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            width: '100%',
            height: '350px', // a bit smaller now
            maxWidth: '700px', // narrower globe = closer avatars
            margin: '0 auto 0 auto',
          }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              onClick={() => setActiveIndex(index)}
              whileHover={{ scale: 1.2 }}
              style={{
                position: 'absolute',
                top: avatarMapPositions[index].top,
                left: avatarMapPositions[index].left,
                transform: 'translate(-50%, -50%)',
                border: activeIndex === index ? '3px solid #0d6efd' : '2px solid white',
                borderRadius: '50%',
                padding: '3px',
                backgroundColor: '#1a1a1a',
                boxShadow: activeIndex === index ? '0 0 20px #0d6efd' : '0 0 10px rgba(255,255,255,0.3)',
                cursor: 'pointer',
                transition: 'all 0.3s ease-in-out',
              }}
            >
              <img
                src={testimonial.avatar}
                alt={testimonial.name}
                style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover' }}
              />
            </motion.div>
          ))}
        </div>

        {/* Testimonial Card */}
        <motion.div
          key={activeIndex}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card
            style={{
              backgroundColor: '#1a1a1a',
              borderRadius: '20px',
              padding: '30px',
              maxWidth: '700px',
              margin: '0 auto',
              border: '1px solid #333',
              boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
              color: 'white',
            }}
          >
            <Card.Body>
              <p style={{ fontSize: '18px', marginBottom: '25px', lineHeight: '1.6' }}>
                "{testimonials[activeIndex].review}"
              </p>
              <h5 style={{ fontWeight: '600', marginBottom: '0' }}>{testimonials[activeIndex].name}</h5>
              <small style={{ color: '#aaa' }}>{testimonials[activeIndex].country}</small>
            </Card.Body>
          </Card>
        </motion.div>
      </Container>
    </div>
  );
};

export default Testimonials;
