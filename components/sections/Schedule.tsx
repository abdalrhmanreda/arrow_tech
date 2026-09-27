"use client";

import { useState } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { techData } from "@/lib/techData";

export default function Schedule() {
  const { schedule } = techData;
  const [selectedDay, setSelectedDay] = useState(15);
  const [selectedTime, setSelectedTime] = useState("10:00 AM");
  const [videoPlatform, setVideoPlatform] = useState("Google Meet");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      alert("Please fill in your name and email.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      await addDoc(collection(db, "schedules"), {
        name,
        email,
        date: `July ${selectedDay}, 2026`,
        time: selectedTime,
        videoPlatform,
        timestamp: serverTimestamp(),
        status: "pending",
      });

      setMessage("Consultation scheduled successfully! Check your email for details.");
      setName("");
      setEmail("");
    } catch (err) {
      console.error("Error scheduling consultation:", err);
      setMessage("Error scheduling consultation. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="schedule" id="schedule">
      <div className="schedule-container">
        <div className="calendar-wrapper">
          <div className="calendar-header">
            <h3>July 2026</h3>
            <div style={{ display: "flex", gap: "8px" }}>
              <button className="calendar-nav">&lt;</button>
              <button className="calendar-nav">&gt;</button>
            </div>
          </div>

          <div className="calendar-weekdays">
            {schedule.days.map((day, idx) => (
              <div key={idx}>{day}</div>
            ))}
          </div>

          <div className="calendar-grid">
            {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
              <div
                key={day}
                className={`calendar-day ${selectedDay === day ? "selected" : ""}`}
                onClick={() => setSelectedDay(day)}
              >
                {day}
              </div>
            ))}
          </div>

          <h4 style={{ marginBottom: "12px", fontSize: "14px", fontWeight: 700 }}>
            Available Time Slots
          </h4>
          <div className="time-slots">
            {schedule.timeSlots.map((slot, idx) => (
              <div
                key={idx}
                className={`time-slot ${selectedTime === slot ? "selected" : ""}`}
                onClick={() => setSelectedTime(slot)}
              >
                {slot}
              </div>
            ))}
          </div>
        </div>

        <div className="schedule-form-wrapper">
          <div className="schedule-header">
            <h2>{schedule.title}</h2>
            <p>{schedule.subtitle}</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                className="form-control"
                required
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                className="form-control"
                required
                placeholder="john@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Preferred Video Platform</label>
              <div className="video-options">
                {["Google Meet", "Zoom"].map((platform) => (
                  <label key={platform} className="video-option">
                    <input
                      type="radio"
                      name="videoPlatform"
                      checked={videoPlatform === platform}
                      onChange={() => setVideoPlatform(platform)}
                    />
                    <div className="video-box">{platform}</div>
                  </label>
                ))}
              </div>
            </div>

            <button type="submit" className="btn btn-primary form-submit" disabled={loading}>
              {loading ? "Scheduling..." : `Confirm for July ${selectedDay} at ${selectedTime}`}
            </button>

            {message && (
              <p style={{ marginTop: "16px", color: message.includes("Error") ? "#ef4444" : "#10b981", fontWeight: 600 }}>
                {message}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
