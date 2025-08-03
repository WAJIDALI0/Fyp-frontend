import React, { useState, useEffect, useRef } from "react";
import { Container, ListGroup, Card, Form, Button, Row, Col, Badge } from "react-bootstrap";

// Mock conversation data simulating what backend would return
const mockConversations = [
  {
    id: "conv1",
    projectId: "Project 123 - Website Design",
    participants: ["client1", "freelancer1"],
    messages: [
      { senderId: "client1", text: "Hi, can you handle the website redesign?", timestamp: Date.now() - 600000, readBy: ["client1", "freelancer1"] },
      { senderId: "freelancer1", text: "Sure, I am available!", timestamp: Date.now() - 550000, readBy: ["client1"] },
    ],
  },
  {
    id: "conv2",
    projectId: "Project 456 - Mobile App",
    participants: ["client2", "freelancer1"],
    messages: [
      { senderId: "client2", text: "Need an Android app developer.", timestamp: Date.now() - 300000, readBy: ["client2", "freelancer1"] },
    ],
  },
  {
    id: "conv3",
    projectId: "Project 789 - Logo Design",
    participants: ["client3", "freelancer2"],
    messages: [],
  },
];

// Main Messaging Component
export default function MessagingApp() {
  const currentUserId = "freelancer1"; // Simulated logged-in user

  // Filter conversations where currentUserId is a participant
  const userConversations = mockConversations.filter((conv) =>
    conv.participants.includes(currentUserId)
  );

  const [selectedConvId, setSelectedConvId] = useState(userConversations[0]?.id || null);
  const [conversations, setConversations] = useState(userConversations);

  const selectedConversation = conversations.find((conv) => conv.id === selectedConvId);

  // For scrolling to bottom of messages
  const messagesEndRef = useRef(null);
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [selectedConversation]);

  // Local state for input message
  const [inputMessage, setInputMessage] = useState("");

  // Handle sending message (locally, simulate backend update)
  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const newMessage = {
      senderId: currentUserId,
      text: inputMessage.trim(),
      timestamp: Date.now(),
      readBy: [currentUserId],
    };

    const updatedConversations = conversations.map((conv) => {
      if (conv.id === selectedConvId) {
        return { ...conv, messages: [...conv.messages, newMessage] };
      }
      return conv;
    });

    setConversations(updatedConversations);
    setInputMessage("");
  };

  // Format message timestamp nicely
  const formatTimestamp = (ts) => new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <Container className="my-4">
      <Row>
        {/* Conversations List */}
        <Col md={4} className="border-end" style={{ maxHeight: "80vh", overflowY: "auto" }}>
          <h5 className="mb-3">Your Conversations</h5>
          <ListGroup>
            {conversations.length === 0 && <div className="text-muted">No conversations available.</div>}
            {conversations.map((conv) => {
              // Get last message snippet
              const lastMsg = conv.messages[conv.messages.length - 1];
              const isUnread = lastMsg && !lastMsg.readBy.includes(currentUserId);
              return (
                <ListGroup.Item
                  key={conv.id}
                  action
                  active={conv.id === selectedConvId}
                  onClick={() => setSelectedConvId(conv.id)}
                  className="d-flex justify-content-between align-items-center"
                  style={{ cursor: "pointer" }}
                >
                  <div>
                    <div className="fw-semibold">{conv.projectId}</div>
                    <small className="text-muted">
                      {lastMsg ? (lastMsg.text.length > 30 ? lastMsg.text.slice(0, 30) + "..." : lastMsg.text) : "No messages yet"}
                    </small>
                  </div>
                  {isUnread && <Badge bg="danger" pill>New</Badge>}
                </ListGroup.Item>
              );
            })}
          </ListGroup>
        </Col>

        {/* Conversation Window */}
        <Col md={8} className="d-flex flex-column" style={{ maxHeight: "80vh" }}>
          {selectedConversation ? (
            <>
              <Card className="flex-grow-1 d-flex flex-column">
                <Card.Header>
                  <h5>{selectedConversation.projectId}</h5>
                  <small className="text-muted">
                    Participants: {selectedConversation.participants.join(", ")}
                  </small>
                </Card.Header>

                <Card.Body style={{ overflowY: "auto", flexGrow: 1 }}>
                  {selectedConversation.messages.length === 0 && (
                    <div className="text-center text-muted mt-5">No messages yet. Start the conversation!</div>
                  )}

                  {selectedConversation.messages.map((msg, idx) => {
                    const isMe = msg.senderId === currentUserId;
                    return (
                      <div
                        key={idx}
                        className={`d-flex flex-column mb-3 align-items-${isMe ? "end" : "start"}`}
                      >
                        <div
                          className={`px-3 py-2 rounded-3 text-white`}
                          style={{
                            backgroundColor: isMe ? "#0d6efd" : "#6c757d",
                            maxWidth: "70%",
                            whiteSpace: "pre-wrap",
                            wordWrap: "break-word",
                          }}
                        >
                          {msg.text}
                        </div>
                        <small className="text-muted mt-1">{formatTimestamp(msg.timestamp)}</small>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </Card.Body>

                <Card.Footer>
                  <Form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSendMessage();
                    }}
                    className="d-flex"
                  >
                    <Form.Control
                      type="text"
                      placeholder="Type your message..."
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      autoComplete="off"
                    />
                    <Button variant="primary" type="submit" className="ms-2">
                      Send
                    </Button>
                  </Form>
                </Card.Footer>
              </Card>
            </>
          ) : (
            <div className="text-center text-muted fs-5">Select a conversation to start messaging.</div>
          )}
        </Col>
      </Row>
    </Container>
  );
}
