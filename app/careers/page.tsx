"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function CareersPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    experience: "",
    position: "",
    cvLink: "",
    portfolioLink: "",
  });
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, experience, position, cvLink } = formData;

    if (!name.trim()) return alert("Please enter your full name");
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return alert("Please enter a valid email address");
    if (!experience) return alert("Please select your experience level");
    if (!position) return alert("Please select a position");
    if (!cvLink || !cvLink.startsWith("http"))
      return alert("Please enter a valid link for your CV (must start with http/https)");

    setLoading(true);
    setFeedback("");

    try {
      await addDoc(collection(db, "applications"), {
        ...formData,
        timestamp: serverTimestamp(),
        status: "new",
      });

      setFeedback("Application submitted successfully! Good luck.");
      setFormData({
        name: "",
        email: "",
        experience: "",
        position: "",
        cvLink: "",
        portfolioLink: "",
      });
    } catch (err) {
      console.error("Error submitting application:", err);
      setFeedback("Error submitting application. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <Navbar currentPath="/careers" />

      <div className="career-hero">
        <h1 className="section-title">Join Our Team</h1>
        <p className="section-description">
          Build the future with us. We&apos;re looking for passionate problem solvers.
        </p>
      </div>

      <section className="career-form-container">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              className="form-control"
              required
              placeholder="John Doe"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              className="form-control"
              required
              placeholder="john@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Experience Level</label>
            <select
              className="form-control"
              required
              value={formData.experience}
              onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
            >
              <option value="" disabled>
                Select Experience
              </option>
              <option value="Junior">Junior (0-2 years)</option>
              <option value="Mid">Mid-Level (2-5 years)</option>
              <option value="Senior">Senior (5+ years)</option>
            </select>
          </div>

          <div className="form-group">
            <label>Position Applying For</label>
            <select
              className="form-control"
              required
              value={formData.position}
              onChange={(e) => setFormData({ ...formData, position: e.target.value })}
            >
              <option value="" disabled>
                Select Position
              </option>
              <option value="Frontend Developer">Frontend Developer</option>
              <option value="Backend Developer">Backend Developer</option>
              <option value="Full Stack Developer">Full Stack Developer</option>
              <option value="UI/UX Designer">UI/UX Designer</option>
              <option value="Mobile Developer">Mobile Developer</option>
            </select>
          </div>

          <div className="form-group">
            <label>CV / Resume Link (Google Drive, Dropbox, etc)</label>
            <input
              type="url"
              className="form-control"
              required
              placeholder="https://drive.google.com/file/d/..."
              value={formData.cvLink}
              onChange={(e) => setFormData({ ...formData, cvLink: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Portfolio Link (Optional)</label>
            <input
              type="url"
              className="form-control"
              placeholder="https://yourportfolio.com"
              value={formData.portfolioLink}
              onChange={(e) => setFormData({ ...formData, portfolioLink: e.target.value })}
            />
          </div>

          <button type="submit" className="btn btn-primary form-submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Application"}
          </button>

          {feedback && (
            <p
              style={{
                marginTop: "16px",
                textAlign: "center",
                color: feedback.includes("Error") ? "#ef4444" : "#10b981",
                fontWeight: 600,
              }}
            >
              {feedback}
            </p>
          )}
        </form>
      </section>

      <Footer />
    </main>
  );
}
