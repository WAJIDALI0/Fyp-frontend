import React, { useState, useEffect, useRef } from "react";
import { Card, Button, Form, Row, Col, ProgressBar, Badge } from "react-bootstrap";
import { FaPen, FaUser } from "react-icons/fa";
import CountryCitySelector from "./CountryCitySelector"; // Your country-city selector component

const FreelancerProfile = ({ setProfileImage }) => {
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "",
    country: "",
    city: "",
    timezone: "",
    title: "",
    description: "",
    hourlyRate: "",
    totalProjects: "",
    successfulProjects: "",
    averageRating: "",
    profileImage: null,
    keywords: [],  // <-- Added keywords array here
  });

  const [currentTime, setCurrentTime] = useState("");
  const [newKeyword, setNewKeyword] = useState(""); // For new keyword input

  const maxDescriptionLength = 5000;
  const penaltyPerCreator = 10; // Each "creator" word reduces allowed characters by 10

  const wrapperRef = useRef(null);

  // Count occurrences of the word "creator" (case insensitive)
  const countCreatorWords = (text) => {
    if (!text) return 0;
    const regex = /creator/gi;
    const matches = text.match(regex);
    return matches ? matches.length : 0;
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        // Could add logic here if needed on outside click
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Update clock based on timezone
  useEffect(() => {
    function updateClock() {
      try {
        const tz = profile.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone;
        const now = new Date();
        const timeString = now.toLocaleTimeString("en-US", {
          timeZone: tz,
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
        });
        setCurrentTime(timeString);
      } catch {
        setCurrentTime(
          new Date().toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit", hour12: false })
        );
      }
    }
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, [profile.timezone]);

  const calculateJobSuccess = () => {
    const { totalProjects, successfulProjects, averageRating } = profile;
    const total = parseInt(totalProjects);
    const success = parseInt(successfulProjects);
    const rating = parseFloat(averageRating);
    if (!total || !success || !rating) return 0;
    const baseScore = (success / total) * 100;
    const adjusted = baseScore * (rating / 5);
    return Math.min(100, Math.round(adjusted));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Calculate used length including penalty for description
    if (name === "description") {
      const creatorsCount = countCreatorWords(value);
      const usedLength = value.length + creatorsCount * penaltyPerCreator;
      if (usedLength > maxDescriptionLength) return; // Prevent exceeding max length with penalty
    }

    setProfile({ ...profile, [name]: value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const image = reader.result;
      setProfile((prev) => ({ ...prev, profileImage: image }));
      if (setProfileImage) {
        setProfileImage(image); // send image to parent if needed
      }
    };
    reader.readAsDataURL(file);
  };

  // --- Keywords management functions ---
  const manageKeywords = (keywords, inputValue, action, keywordToRemove = null) => {
    if (!Array.isArray(keywords)) keywords = [];

    if (action === "add") {
      const trimmed = inputValue.trim();
      if (
        trimmed === "" ||
        keywords.includes(trimmed) ||
        keywords.length >= 15
      ) {
        return keywords;
      }
      return [...keywords, trimmed];
    }

    if (action === "remove") {
      return keywords.filter((k) => k !== keywordToRemove);
    }

    return keywords;
  };

  const addKeyword = () => {
    setProfile((prev) => ({
      ...prev,
      keywords: manageKeywords(prev.keywords, newKeyword, "add"),
    }));
    setNewKeyword("");
  };

  const removeKeyword = (keyword) => {
    setProfile((prev) => ({
      ...prev,
      keywords: manageKeywords(prev.keywords, null, "remove", keyword),
    }));
  };
  // --- End Keywords management ---
  const saveProfileToBackend = async () => {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch("http://localhost:5000/api/freelancers/profile", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        ...profile,
        firstName: profile.name.split(" ")[0] || "",
        lastName: profile.name.split(" ").slice(1).join(" ") || "",
      }),
    });

    const text = await response.text(); // 👈 get raw text first

    let data;
    try {
      data = JSON.parse(text); // 👈 attempt JSON parsing
    } catch (jsonErr) {
      console.error("Invalid JSON response:", text);
      throw new Error("Invalid JSON response");
    }

    if (!response.ok) {
      alert(data.message || "Failed to update profile");
    } else {
      alert("Profile updated successfully!");
      setEditing(false);
    }

  } catch (err) {
    console.error("Error updating profile:", err);
    alert("Error updating profile");
  }
};




  const jobSuccessScore = calculateJobSuccess();

  return (
    <Card
      className="p-4 shadow-lg border-0 rounded-4 mb-5"
      style={{ maxWidth: 800, margin: "auto", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}
    >
      {/* Existing Profile Image, Name, Location, Edit Button etc */}
      <Row className="align-items-center mb-4">
        <Col xs={12} md={3} className="position-relative text-center mb-3 mb-md-0">
          <div
            className="rounded-circle border border-3 bg-light d-flex justify-content-center align-items-center mx-auto"
            style={{ width: "120px", height: "120px", overflow: "hidden", position: "relative" }}
          >
            {profile.profileImage ? (
              <img
                src={profile.profileImage}
                alt="Profile"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : (
              <FaUser size={64} className="text-muted" />
            )}
            {editing && (
              <>
                <Form.Label
                  htmlFor="imageUpload"
                  className="position-absolute top-0 end-0 bg-white px-2 py-1 rounded-circle border shadow-sm"
                  style={{ cursor: "pointer", fontSize: "1rem", zIndex: 2 }}
                  title="Change Profile Image"
                >
                  <FaPen size={16} />
                </Form.Label>
                <Form.Control
                  id="imageUpload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="d-none"
                />
              </>
            )}
          </div>
        </Col>

        <Col md={9}>
          <Row className="mb-2 align-items-center">
            <Col xs={8}>
              {editing ? (
                <Form.Control
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  size="lg"
                  className="fw-bold"
                />
              ) : (
                <h3 className="fw-bold">{profile.name || "Your Name"}</h3>
              )}

              <div ref={wrapperRef} style={{ position: "relative", marginTop: "0.25rem" }}>
                {editing ? (
                  <CountryCitySelector
                    selectedCountry={profile.country}
                    selectedCity={profile.city}
                    selectedTimezone={profile.timezone}
                    onChange={(data) => {
                      setProfile((prev) => ({
                        ...prev,
                        ...data, // update country, city, timezone
                      }));
                    }}
                  />
                ) : (
                  <>
                    <p className="text-muted fs-5 mb-1">
                      {profile.city && profile.country
                        ? `${profile.city}, ${profile.country}`
                        : "Location"}
                    </p>
                    {profile.timezone && (
                      <p
                        className="text-muted small d-flex align-items-center"
                        style={{ gap: "8px", fontStyle: "italic" }}
                      >
                        <span>Timezone: {profile.timezone}</span>
                        <span
                          style={{
                            backgroundColor: "#e9ecef",
                            padding: "2px 8px",
                            borderRadius: "12px",
                            fontWeight: "600",
                            fontFamily: "'Courier New', Courier, monospace",
                            userSelect: "none",
                            minWidth: "70px",
                            textAlign: "center",
                          }}
                          title="Current local time"
                        >
                          {currentTime}
                        </span>
                      </p>
                    )}
                  </>
                )}
              </div>
            </Col>

            <Col xs={4} className="text-end">
              <Button
  size="sm"
  variant={editing ? "success" : "outline-secondary"}
  onClick={() => {
    if (editing) {
      saveProfileToBackend();
    } else {
      setEditing(true);
    }
  }}
>
  {editing ? "Save" : "Edit Profile"}
</Button>

            </Col>
          </Row>
        </Col>
      </Row>

      <hr />

      {/* Title and Hourly Rate */}
      <Row className="mb-3">
        <Col md={6}>
          <strong>Title</strong>
          <div>
            {editing ? (
              <Form.Control
                type="text"
                name="title"
                value={profile.title}
                onChange={handleChange}
                placeholder="Your professional title"
              />
            ) : (
              <p>{profile.title || "Your Title"}</p>
            )}
          </div>
        </Col>
        <Col md={6}>
          <strong>Hourly Rate</strong>
          <div>
            {editing ? (
              <Form.Control
                type="number"
                name="hourlyRate"
                value={profile.hourlyRate}
                onChange={handleChange}
                placeholder="$/hour"
                min="0"
                step="any"
              />
            ) : (
              <p>{profile.hourlyRate ? `$${profile.hourlyRate}/hr` : "Hourly Rate"}</p>
            )}
          </div>
        </Col>
      </Row>

      {/* Description */}
      <Row>
        <Col>
          <strong>Description</strong>
          {editing ? (
            <>
              <Form.Control
                as="textarea"
                name="description"
                rows={3}
                value={profile.description}
                onChange={handleChange}
                placeholder="Write a brief description about your work"
                style={{ resize: "vertical" }}
              />
              <div className="text-muted small mt-1" style={{ fontStyle: "italic" }}>
                {maxDescriptionLength -
                  (profile.description.length +
                    countCreatorWords(profile.description) * penaltyPerCreator)}{" "}
                characters left
              </div>
            </>
          ) : (
            <p style={{ whiteSpace: "pre-wrap" }}>{profile.description || "Your professional summary"}</p>
          )}
        </Col>
      </Row>

      <hr />

      {/* Projects and Rating */}
      <Row className="mb-3 text-center text-md-start">
        <Col md={4}>
          <strong>Completed Projects</strong>
          <p>{profile.successfulProjects || 0}</p>
        </Col>
        <Col md={4}>
          <strong>Total Projects</strong>
          <p>{profile.totalProjects || 0}</p>
        </Col>
        <Col md={4}>
          <strong>Average Rating</strong>
          <p>{profile.averageRating || "0.0"} / 5</p>
        </Col>
      </Row>

      {/* Job Success Progress */}
      <Row className="align-items-center">
        <Col md={6}>
          <strong>Job Success</strong>
          <ProgressBar
            now={jobSuccessScore}
            label={`${jobSuccessScore}%`}
            variant={jobSuccessScore > 75 ? "success" : jobSuccessScore > 40 ? "warning" : "danger"}
            animated
            style={{ height: "25px", fontWeight: "600" }}
          />
        </Col>
        <Col md={6} className="text-end mt-3 mt-md-0">
          {!editing && (
            <Button variant="primary" onClick={() => setEditing(true)}>
              Edit Profile
            </Button>
          )}
        </Col>
      </Row>

      <hr />

      {/* --- Keywords Section --- */}
      <Row className="mt-3">
        <Col>
          <h5>Keywords (Up to 15)</h5>
          {editing && (
            <Form
              onSubmit={(e) => {
                e.preventDefault();
                addKeyword();
              }}
            >
              <Row className="mb-3">
                <Col xs={9}>
                  <Form.Control
                    type="text"
                    placeholder="Enter a skill or keyword"
                    value={newKeyword}
                    onChange={(e) => setNewKeyword(e.target.value)}
                    maxLength={30}
                    disabled={!editing}
                  />
                </Col>
                <Col xs={3}>
                  <Button type="submit" disabled={!newKeyword.trim()}>
                    Add
                  </Button>
                </Col>
              </Row>
            </Form>
          )}

          <div style={{ minHeight: "60px" }}>
            {profile.keywords.length === 0 && <p className="text-muted">No keywords added yet.</p>}
            {profile.keywords.map((kw) => (
              <Badge
                key={kw}
                pill
                bg="secondary"
                className="me-2 mb-2"
                style={{ cursor: editing ? "pointer" : "default", userSelect: "none" }}
                onClick={() => editing && removeKeyword(kw)}
                title={editing ? "Click to remove" : ""}
              >
                {kw} &times;
              </Badge>
            ))}
          </div>

          <p className="text-muted mt-2">
            Keywords count: {profile.keywords.length} / 15
          </p>
        </Col>
      </Row>
    </Card>
  );
};

export default FreelancerProfile;
