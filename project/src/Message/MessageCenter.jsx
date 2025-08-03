// src/Message/MessageCenter.jsx
import React, { useState } from 'react';
import { Card, Form, Button, ListGroup } from 'react-bootstrap';

const MessageCenter = ({ role }) => {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');

  const handleSend = () => {
    if (!text.trim()) return;
    const newMessage = { sender: role, content: text };
    setMessages([...messages, newMessage]);
    setText('');
  };

  return (
    <Card className="p-3 shadow-sm">
      <h5 className="mb-3 text-primary">
        {role === 'client' ? 'Client to Freelancer Messages' : 'Freelancer to Client Messages'}
      </h5>

      <ListGroup style={{ maxHeight: '300px', overflowY: 'auto', marginBottom: '1rem' }}>
        {messages.map((msg, index) => (
          <ListGroup.Item key={index}>
            <strong>{msg.sender}:</strong> {msg.content}
          </ListGroup.Item>
        ))}
      </ListGroup>

      <Form>
        <Form.Control
          type="text"
          value={text}
          placeholder="Type your message..."
          onChange={(e) => setText(e.target.value)}
        />
        <Button className="mt-2" onClick={handleSend}>
          Send
        </Button>
      </Form>
    </Card>
  );
};

export default MessageCenter;
