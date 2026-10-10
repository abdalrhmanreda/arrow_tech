"use client";

import { useState } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { techData } from "@/lib/techData";
import { focusFirstInvalid, isEmail } from "@/lib/validation";
import Alert, { type FormStatus } from "@/components/ui/Alert";
import Field from "@/components/ui/Field";
import Icon from "@/components/ui/Icon";

const SERVICES = ["Custom Software", "Mobile App", "Web Development", "AI & ML", "Cloud Solutions", "Other"];

const EMPTY_FORM = { name: "", email: "", service: SERVICES[0], message: "" };

type Errors = Partial<Record<"name" | "email" | "message", string>>;

export default function ContactForm() {
  const { contact } = techData;
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<FormStatus>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    const nextErrors: Errors = {};
    if (!formData.name.trim()) nextErrors.name = "Enter your full name.";
    if (!isEmail(formData.email)) nextErrors.email = "Enter a valid email address.";
    if (!formData.message.trim()) nextErrors.message = "Tell us a little about your project.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      focusFirstInvalid(form);
      return;
    }

    setLoading(true);
    setStatus(null);

    try {
      await addDoc(collection(db, "messages"), {
        ...formData,
        timestamp: serverTimestamp(),
        status: "new",
      });

      setStatus({ type: "success", text: "Message sent successfully! We will get back to you shortly." });
      setFormData(EMPTY_FORM);
    } catch (err) {
      console.error("Error submitting contact form:", err);
      setStatus({ type: "error", text: "Failed to send message. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section contact" id="contact">
      <div className="container contact-container">
        <div className="contact-info" data-reveal>
          <span className="eyebrow">Contact</span>
          <h2 className="section-title">{contact.title}</h2>
          <p className="section-description">{contact.description}</p>
          <ul className="contact-details">
            {contact.details.map((item) => (
              <li key={item.label}>
                <span className="icon-tile" aria-hidden="true">
                  <Icon name={item.icon} size={20} />
                </span>
                <div>
                  <div className="contact-detail-label">{item.label}</div>
                  <div className="contact-detail-value">
                    {item.icon === "mail" ? (
                      <a href={`mailto:${item.value}`} className="text-link">
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <form className="card card-pad contact-form" onSubmit={handleSubmit} noValidate data-reveal>
          <h3 className="form-title">{contact.form.title}</h3>

          <div className="form-grid form-grid--2">
            <Field label="Full name" error={errors.name}>
              {(control) => (
                <input
                  {...control}
                  type="text"
                  className="input"
                  autoComplete="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              )}
            </Field>

            <Field label="Service interested in" full>
              {(control) => (
                <select
                  {...control}
                  className="input"
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                >
                  {SERVICES.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              )}
            </Field>

            <Field label="Project details" error={errors.message} full>
              {(control) => (
                <textarea
                  {...control}
                  className="input"
                  placeholder="Tell us about your project..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              )}
            </Field>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner" aria-hidden="true" />
                  Sending…
                </>
              ) : (
                <>
                  {contact.form.submitText}
                  <Icon name="arrowRight" className="btn-arrow" />
                </>
              )}
            </button>
          </div>

          {status ? (
            <Alert type={status.type} className="form-status">
              {status.text}
            </Alert>
          ) : null}
        </form>
      </div>
    </section>
  );
}
