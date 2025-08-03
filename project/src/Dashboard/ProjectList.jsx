import React, { useState } from 'react';
import { Container, Row, Col, Table, Button, Badge } from 'react-bootstrap';
import { motion } from 'framer-motion';

const initialProjects = [
  { id: 1, name: 'Website Redesign', deadline: '2025-06-15', status: 'In Progress' },
  { id: 2, name: 'Mobile App Development', deadline: '2025-07-01', status: 'Pending' },
  // Add more projects as needed
];

const statusVariant = (status) => {
  switch (status) {
    case 'In Progress': return 'warning';
    case 'Pending': return 'secondary';
    case 'Completed': return 'success';
    default: return 'light';
  }
};

const ProjectList = () => {
  const [projects, setProjects] = useState(initialProjects);

  const markComplete = (id) => {
    const updated = projects.map(p =>
      p.id === id ? { ...p, status: 'Completed' } : p
    );
    setProjects(updated);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <Container fluid className="py-3">
        <Row className="justify-content-center">
          <Col xs={12} lg={10}>
            <h4 className="mb-3 text-center text-lg-start">Ongoing Projects</h4>
            <div className="table-responsive">
              <Table striped bordered hover responsive="sm">
                <thead>
                  <tr>
                    <th>Project Name</th>
                    <th>Deadline</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map(project => (
                    <tr key={project.id}>
                      <td>{project.name}</td>
                      <td>{project.deadline}</td>
                      <td>
                        <Badge bg={statusVariant(project.status)}>{project.status}</Badge>
                      </td>
                      <td>
                        <motion.div whileHover={{ scale: 1.05 }} style={{ display: 'inline-block' }}>
                          <Button
                            variant="success"
                            size="sm"
                            onClick={() => markComplete(project.id)}
                            disabled={project.status === 'Completed'}
                          >
                            Mark Complete
                          </Button>
                        </motion.div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          </Col>
        </Row>
      </Container>
    </motion.div>
  );
};

export default ProjectList;
