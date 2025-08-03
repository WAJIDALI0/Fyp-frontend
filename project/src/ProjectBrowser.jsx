import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Card, Button, Form, Toast, ToastContainer, Collapse } from "react-bootstrap";

const projects = [
  {
    id: 1,
    title: "Website Redesign",
    client: "Tech Solutions Ltd.",
    budget: "$3000",
    deadline: "22nd January 2025",
    description:
      "Redesign the company website to improve UX, speed, and branding. HTML, CSS, React are preferred.",
  },
  {
    id: 2,
    title: "Logo Design",
    client: "StartX Solutions Ltd.",
    budget: "$1500",
    deadline: "21st January 2025",
    description:
      "Create a modern, minimalistic logo for a fintech startup. Creativity is a must.",
  },
  {
    id: 3,
    title: "Brand Design",
    client: "Pixel Branders Ltd.",
    budget: "$5000",
    deadline: "18th January 2025",
    description:
      "Full brand design including logo, color palette, and guidelines for print and digital media.",
  },
];

const ProjectBrowser = () => {
  const [showFormIds, setShowFormIds] = useState([]);
  const [showDetailsIds, setShowDetailsIds] = useState([]);
  const [applicationTexts, setApplicationTexts] = useState({});
  const [showToast, setShowToast] = useState(false);
  const maxCharacters = 5000;

  const toggleForm = (id) => {
    setShowFormIds((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
    );
    setApplicationTexts((prev) => ({ ...prev, [id]: "" }));
  };

  const toggleDetails = (id) => {
    setShowDetailsIds((prev) =>
      prev.includes(id) ? prev.filter((did) => did !== id) : [...prev, id]
    );
  };

  const handleTextChange = (id, value) => {
    setApplicationTexts((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e, id) => {
    e.preventDefault();
    const text = applicationTexts[id] || "";
    if (text.trim().length === 0 || text.length > maxCharacters) return;
    setShowFormIds((prev) => prev.filter((fid) => fid !== id));
    setShowToast(true);
  };

  return (
    <>
      <div className="bg-dark min-vh-100 py-5 text-white">
        <Container style={{ maxWidth: "720px" }}>
          <h1 className="mb-4" style={{ color: "#17a2b8" }}>
            🌐 Browse Freelance Projects
          </h1>

          {projects.map((project) => {
            const isFormOpen = showFormIds.includes(project.id);
            const isDetailsOpen = showDetailsIds.includes(project.id);
            const applicationText = applicationTexts[project.id] || "";

            return (
              <Card
                key={project.id}
                className="mb-4 p-4 shadow rounded"
                style={{
                  background:
                    "linear-gradient(135deg, #212529 0%, #2c3036 100%)",
                  width: "100%",
                }}
              >
                <Card.Body>
                  <Card.Title style={{ color: "#17a2b8", fontWeight: "700" }}>
                    {project.title}
                  </Card.Title>
                  <Card.Text>
                    <strong style={{ color: "white" }}>Client:</strong>{" "}
                    <span style={{ color: "white" }}>{project.client}</span>
                  </Card.Text>
                  <Card.Text>
                    <strong style={{ color: "white" }}>Budget:</strong>{" "}
                    <span style={{ color: "white" }}>{project.budget}</span>
                  </Card.Text>
                  <Card.Text>
                    <strong style={{ color: "white" }}>Deadline:</strong>{" "}
                    <span style={{ color: "white" }}>{project.deadline}</span>
                  </Card.Text>

                  <div className="d-flex gap-3 mt-3">
                    <Button
                      variant="outline-info"
                      size="sm"
                      onClick={() => toggleDetails(project.id)}
                      aria-expanded={isDetailsOpen}
                      aria-controls={`details-${project.id}`}
                    >
                      {isDetailsOpen ? "Hide Details" : "View Details"}
                    </Button>

                    <Button
                      variant="info"
                      size="sm"
                      onClick={() => toggleForm(project.id)}
                      aria-expanded={isFormOpen}
                      aria-controls={`apply-form-${project.id}`}
                    >
                      {isFormOpen ? "Cancel" : "Apply Now"}
                    </Button>
                  </div>

                  <Collapse in={isDetailsOpen}>
                    <div
                      id={`details-${project.id}`}
                      className="mt-3"
                      style={{ color: "white", fontSize: "0.95rem" }}
                    >
                      {project.description}
                    </div>
                  </Collapse>

                  <Collapse in={isFormOpen}>
                    <Form
                      id={`apply-form-${project.id}`}
                      className="mt-3"
                      onSubmit={(e) => handleSubmit(e, project.id)}
                    >
                      <Form.Group className="mb-3">
                        <Form.Control
                          as="textarea"
                          rows={4}
                          required
                          value={applicationText}
                          onChange={(e) =>
                            handleTextChange(project.id, e.target.value)
                          }
                          maxLength={maxCharacters}
                          placeholder="Write your proposal here..."
                          style={{
                            backgroundColor: "#343a40",
                            color: "white",
                            border: "1px solid #17a2b8",
                          }}
                        />
                        <div className="text-muted mt-1" style={{ fontSize: "0.8rem" }}>
                          {applicationText.length}/{maxCharacters} characters
                        </div>
                      </Form.Group>
                      <Button
                        type="submit"
                        variant="success"
                        disabled={
                          applicationText.trim().length === 0 ||
                          applicationText.length > maxCharacters
                        }
                        className="w-100"
                      >
                        Submit Application
                      </Button>
                    </Form>
                  </Collapse>
                </Card.Body>
              </Card>
            );
          })}
        </Container>

        <ToastContainer position="bottom-end" className="p-3">
          <Toast
            show={showToast}
            bg="success"
            onClose={() => setShowToast(false)}
            delay={3000}
            autohide
          >
            <Toast.Header closeButton={false}>
              <strong className="me-auto">✅ Proposal Sent</strong>
              <small>Just now</small>
            </Toast.Header>
            <Toast.Body className="text-white">
              Your application has been submitted successfully.
            </Toast.Body>
          </Toast>
        </ToastContainer>
      </div>
    </>
  );
};

export default ProjectBrowser;
