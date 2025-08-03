import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Button, Form, Card, Row, Col, Toast } from 'react-bootstrap';
import { Camera } from 'react-bootstrap-icons';
import { useNavigate } from 'react-router-dom';

const ClientDashboard = () => {
  const [client, setClient] = useState(null);
  const [editing, setEditing] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [originalClient, setOriginalClient] = useState(null); // for cancel

  const [newProject, setNewProject] = useState({
    name: '',
    description: '',
    deadline: '',
    price: ''
  });

  const navigate = useNavigate();

  useEffect(() => {
    const fetchClient = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        console.log("Token missing")
      };

      try {
        const { data } = await axios.get('http://localhost:5000/api/clients/profile', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setClient(data.client);
        // Removed: auto-edit mode if fields are missing
      } catch (err) {
        console.error('Fetch error:', err);
      }
    };

    fetchClient();
  }, []);

  const handleInputChange = (e) => {
    setClient({ ...client, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  // Separate upload handler for profile image
  const handleImageUpload = async () => {
    if (!imageFile) return;
    const token = localStorage.getItem('token');
    const formData = new FormData();
    formData.append('email', client.email); // send email as required by backend
    formData.append('file', imageFile); // send file as 'file'
    try {
      const res = await axios.post(
        'http://localhost:5000/api/clients/upload-profile-image',
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setClient({ ...client, profileImage: res.data.imageUrl });
      setToastMessage('Profile image uploaded');
      setShowToast(true);
      setImageFile(null);
      setImagePreview(null);
    } catch (err) {
      setToastMessage('Image upload failed.');
      setShowToast(true);
      console.error('Image upload failed:', err);
    }
  };

  // Save only text fields
  const saveChanges = async () => {
    const token = localStorage.getItem('token');
    try {
      const res = await axios.put(
        'http://localhost:5000/api/clients/profile',
        {
          firstName: client.firstName,
          lastName: client.lastName,
          companyName: client.companyName,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setClient(res.data.client);
      setToastMessage('Profile updated');
      setShowToast(true);
      setEditing(false);
    } catch (err) {
      setToastMessage('Update failed.');
      setShowToast(true);
      console.error('Update failed:', err);
    }
  };

  // When entering edit mode, save original client info
  const startEditing = () => {
    setOriginalClient(client);
    setEditing(true);
  };

  // Cancel editing: revert to original info
  const cancelEditing = () => {
    setClient(originalClient);
    setEditing(false);
  };

  const handleProjectChange = (e) => {
    setNewProject({ ...newProject, [e.target.name]: e.target.value });
  };

  const createProject = async () => {
    const token = localStorage.getItem('clientToken');
    try {
      await axios.post(
        'http://localhost:5000/api/clients/create-project',
        newProject,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setToastMessage('Project created');
      setShowToast(true);
      setNewProject({ name: '', description: '', deadline: '', price: '' });
    } catch (err) {
      console.error('Project creation failed:', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('client');
    localStorage.removeItem('role');
    navigate('/login');
  };

  if (!client) return <div>Loading...</div>;

  return (
    <div className="container mt-4">
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
        <Button variant="outline-danger" onClick={handleLogout}>
          Logout
        </Button>
      </div>
      <Toast
        show={showToast}
        onClose={() => setShowToast(false)}
        delay={3000}
        autohide
        style={{ position: 'fixed', top: 10, right: 10, zIndex: 9999 }}
      >
        <Toast.Body>{toastMessage}</Toast.Body>
      </Toast>

      <Card className="p-4 shadow-lg">
        <Row>
          <Col md={3} className="text-center">
            <div style={{ position: 'relative' }}>
              <img
                src={imagePreview ? imagePreview : (client.profileImage ? `http://localhost:5000${client.profileImage}` : '/default-profile.png')}
                alt="Profile"
                className="img-fluid rounded-circle border border-secondary"
                style={{ width: 150, height: 150, objectFit: 'cover' }}
              />
              <label htmlFor="profile-upload" style={{ position: 'absolute', bottom: 0, right: 5, cursor: 'pointer' }}>
                <Camera size={24} className="bg-light rounded-circle p-1 border" />
                <input
                  id="profile-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  hidden
                />
              </label>
              {editing && (
                <Button
                  variant="info"
                  size="sm"
                  className="mt-2"
                  onClick={handleImageUpload}
                  disabled={!imageFile}
                >
                  Upload
                </Button>
              )}
            </div>
          </Col>
          <Col md={9}>
            <h3>Client Profile</h3>
            {!editing ? (
              <div>
                <Row>
                  <Col md={6}>
                    <div className="mb-3">
                      <strong>First Name:</strong> {client.firstName || '-'}
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="mb-3">
                      <strong>Last Name:</strong> {client.lastName || '-'}
                    </div>
                  </Col>
                </Row>
                <div className="mb-3">
                  <strong>Email:</strong> {client.email || '-'}
                </div>
                <div className="mb-3">
                  <strong>Company Name:</strong> {client.companyName || '-'}
                </div>
                <Button variant="primary" onClick={startEditing}>
                  Edit Profile
                </Button>
              </div>
            ) : (
              <Form>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>First Name</Form.Label>
                      <Form.Control
                        name="firstName"
                        value={client.firstName || ''}
                        onChange={handleInputChange}
                        disabled={!editing}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Last Name</Form.Label>
                      <Form.Control
                        name="lastName"
                        value={client.lastName || ''}
                        onChange={handleInputChange}
                        disabled={!editing}
                      />
                    </Form.Group>
                  </Col>
                </Row>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control value={client.email || ''} disabled />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Company Name</Form.Label>
                  <Form.Control
                    name="companyName"
                    value={client.companyName || ''}
                    onChange={handleInputChange}
                    disabled={!editing}
                  />
                </Form.Group>
                <Button variant="success" className="me-2" onClick={saveChanges}>
                  Save
                </Button>
                <Button variant="secondary" onClick={cancelEditing}>
                  Cancel
                </Button>
              </Form>
            )}
          </Col>
        </Row>
      </Card>

      <Card className="p-4 shadow-lg mt-5">
        <h4>Create New Project</h4>
        <Form>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Project Name</Form.Label>
                <Form.Control
                  name="name"
                  value={newProject.name}
                  onChange={handleProjectChange}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Deadline</Form.Label>
                <Form.Control
                  type="date"
                  name="deadline"
                  value={newProject.deadline}
                  onChange={handleProjectChange}
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Description</Form.Label>
                <Form.Control
                  as="textarea"
                  name="description"
                  rows={4}
                  value={newProject.description}
                  onChange={handleProjectChange}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Price</Form.Label>
                <Form.Control
                  type="number"
                  name="price"
                  value={newProject.price}
                  onChange={handleProjectChange}
                />
              </Form.Group>
            </Col>
          </Row>
          <Button variant="success" onClick={createProject}>
            Post Project
          </Button>
        </Form>
      </Card>
    </div>
  );
};

export default ClientDashboard;
