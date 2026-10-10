"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { techData } from "@/lib/techData";
import { focusFirstInvalid, isEmail } from "@/lib/validation";
import Alert, { type FormStatus } from "@/components/ui/Alert";
import Field from "@/components/ui/Field";
import Icon from "@/components/ui/Icon";
import SectionHeader from "@/components/ui/SectionHeader";

const VIDEO_PLATFORMS = ["Google Meet", "Zoom"];
/** How many months ahead a visitor can book. */
const MONTHS_AHEAD = 6;

const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

export default function Schedule() {
  const { schedule } = techData;

  // Dates depend on the visitor's clock, so they are set after mount to keep the static HTML stable.
  const [today, setToday] = useState<Date | null>(null);
  const [view, setView] = useState<{ year: number; month: number } | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState(schedule.timeSlots[0]);
  const [videoPlatform, setVideoPlatform] = useState(VIDEO_PLATFORMS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<FormStatus>(null);

  useEffect(() => {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const firstBookable = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 1);
    setToday(start);
    setSelectedDate(firstBookable);
    setView({ year: firstBookable.getFullYear(), month: firstBookable.getMonth() });
  }, []);

  const formatDate = (date: Date) =>
    `${schedule.months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;

  const monthIndex = (year: number, month: number) => year * 12 + month;
  const currentIndex = today ? monthIndex(today.getFullYear(), today.getMonth()) : 0;
  const viewIndex = view ? monthIndex(view.year, view.month) : 0;
  const canGoPrev = Boolean(view) && viewIndex > currentIndex;
  const canGoNext = Boolean(view) && viewIndex < currentIndex + MONTHS_AHEAD;

  const shiftMonth = (delta: number) => {
    if (!view) return;
    const next = new Date(view.year, view.month + delta, 1);
    setView({ year: next.getFullYear(), month: next.getMonth() });
  };

  const leadingBlanks = view ? new Date(view.year, view.month, 1).getDay() : 0;
  const daysInMonth = view ? new Date(view.year, view.month + 1, 0).getDate() : 0;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    const nextErrors: typeof errors = {};
    if (!name.trim()) nextErrors.name = "Enter your full name.";
    if (!isEmail(email)) nextErrors.email = "Enter a valid email address.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      focusFirstInvalid(form);
      return;
    }
    if (!selectedDate) return;

    setLoading(true);
    setStatus(null);

    try {
      await addDoc(collection(db, "schedules"), {
        name,
        email,
        date: formatDate(selectedDate),
        time: selectedTime,
        videoPlatform,
        timestamp: serverTimestamp(),
        status: "pending",
      });

      setStatus({
        type: "success",
        text: "Consultation scheduled successfully! Check your email for details.",
      });
      setName("");
      setEmail("");
    } catch (err) {
      console.error("Error scheduling consultation:", err);
      setStatus({ type: "error", text: "Error scheduling consultation. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section section--subtle schedule" id="schedule">
      <div className="container">
        <SectionHeader eyebrow="Consultation" title={schedule.title} description={schedule.subtitle} />

        <form className="card schedule-card" onSubmit={handleSubmit} noValidate data-reveal>
          <div className="schedule-pane">
            <div className="calendar-header">
              <h3 aria-live="polite">
                {view ? `${schedule.months[view.month]} ${view.year}` : "Select a date"}
              </h3>
              <div>
                <button
                  type="button"
                  className="icon-btn icon-btn--sm"
                  onClick={() => shiftMonth(-1)}
                  disabled={!canGoPrev}
                  aria-label="Previous month"
                >
                  <Icon name="chevronLeft" />
                </button>
                <button
                  type="button"
                  className="icon-btn icon-btn--sm"
                  onClick={() => shiftMonth(1)}
                  disabled={!canGoNext}
                  aria-label="Next month"
                >
                  <Icon name="chevronRight" />
                </button>
              </div>
            </div>

            <div className="calendar-weekdays" aria-hidden="true">
              {schedule.days.map((day) => (
                <div key={day}>{day}</div>
              ))}
            </div>

            <div className="calendar-grid" role="group" aria-label="Available dates">
              {view && today
                ? [
                    ...Array.from({ length: leadingBlanks }, (_, i) => <span key={`blank-${i}`} />),
                    ...Array.from({ length: daysInMonth }, (_, i) => {
                      const date = new Date(view.year, view.month, i + 1);
                      const isSelected = selectedDate ? sameDay(date, selectedDate) : false;
                      return (
                        <button
                          key={i}
                          type="button"
                          className={`calendar-day ${sameDay(date, today) ? "is-today" : ""}`}
                          disabled={date <= today}
                          aria-pressed={isSelected}
                          aria-label={formatDate(date)}
                          onClick={() => setSelectedDate(date)}
                        >
                          {i + 1}
                        </button>
                      );
                    }),
                  ]
                : null}
            </div>

            <fieldset className="schedule-slots">
              <legend className="label">Available time slots</legend>
              <div className="choice-grid">
                {schedule.timeSlots.map((slot) => (
                  <label key={slot} className="choice">
                    <input
                      type="radio"
                      name="timeSlot"
                      checked={selectedTime === slot}
                      onChange={() => setSelectedTime(slot)}
                    />
                    <span>{slot}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <div className="schedule-pane">
            <div className="form-grid">
              <h3>Your details</h3>

              <Field label="Full name" error={errors.name}>
                {(control) => (
                  <input
                    {...control}
                    type="text"
                    className="input"
                    autoComplete="name"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                )}
              </Field>

              <Field label="Email address" error={errors.email}>
                {(control) => (
                  <input
                    {...control}
                    type="email"
                    className="input"
                    autoComplete="email"
                    placeholder="john@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                )}
              </Field>

              <fieldset className="field">
                <legend className="label" style={{ marginBottom: 6 }}>
                  Preferred video platform
                </legend>
                <div className="choice-grid">
                  {VIDEO_PLATFORMS.map((platform) => (
                    <label key={platform} className="choice">
                      <input
                        type="radio"
                        name="videoPlatform"
                        checked={videoPlatform === platform}
                        onChange={() => setVideoPlatform(platform)}
                      />
                      <span>{platform}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="schedule-summary" aria-live="polite">
                <Icon name="calendar" size={18} />
                <div>
                  <span>Your consultation</span>
                  <strong>
                    {selectedDate ? `${formatDate(selectedDate)} at ${selectedTime}` : "Loading dates…"}
                  </strong>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg btn-block"
                disabled={loading || !selectedDate}
              >
                {loading ? (
                  <>
                    <span className="spinner" aria-hidden="true" />
                    Scheduling…
                  </>
                ) : (
                  "Confirm consultation"
                )}
              </button>

              {status ? <Alert type={status.type}>{status.text}</Alert> : null}
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
