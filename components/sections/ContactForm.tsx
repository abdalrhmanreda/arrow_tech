"use client";

import { useState } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { techData } from "@/lib/techData";

export default function ContactForm() {
  const { contact } = techData;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "Custom Software",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setFeedback("");

    try {
      await addDoc(collection(db, "messages"), {
        ...formData,
        timestamp: serverTimestamp(),
        status: "new",
      });

      setFeedback("Message sent successfully! We will get back to you shortly.");
      setFormData({
        name: "",
        email: "",
        service: "Custom Software",
        message: "",
      });
    } catch (err) {
      console.error("Error submitting contact form:", err);
      setFeedback("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <div className="contact-info">
          <h3>{contact.title}</h3>
          <p>{contact.description}</p>
          <ul className="contact-details">
            {contact.details.map((item, idx) => (
              <li key={idx}>
                <div className="contact-icon">{item.icon}</div>
                <div>
                  <div style={{ fontSize: "14px", color: "var(--text-secondary)" }}>
                    {item.label}
                  </div>
                  <div style={{ fontSize: "18px", fontWeight: 700 }}>{item.value}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h4 style={{ fontSize: "24px", fontWeight: 800, marginBottom: "24px" }}>
            {contact.form.title}
          </h4>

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
              placeholder="john@company.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Service Interested In</label>
            <select
              className="form-control"
              value={formData.service}
              onChange={(e) => setFormData({ ...formData, service: e.target.value })}
            >
              <option value="Custom Software">Custom Software</option>
              <option value="Mobile App">Mobile App</option>
              <option value="Web Development">Web Development</option>
              <option value="AI & ML">AI & ML</option>
              <option value="Cloud Solutions">Cloud Solutions</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label>Project Details</label>
            <textarea
              className="form-control"
              required
              placeholder="Tell us about your project..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary form-submit" disabled={loading}>
            {loading ? "Sending..." : contact.form.submitText}
          </button>

          {feedback && (
            <p
              style={{
                marginTop: "16px",
                color: feedback.includes("Failed") ? "#ef4444" : "#10b981",
                fontWeight: 600,
              }}
            >
              {feedback}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
