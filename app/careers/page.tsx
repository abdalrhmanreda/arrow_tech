"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import Alert, { type FormStatus } from "@/components/ui/Alert";
import Field from "@/components/ui/Field";
import SectionHeader from "@/components/ui/SectionHeader";
import { db } from "@/lib/firebase";
import { focusFirstInvalid, isEmail, isHttpUrl } from "@/lib/validation";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const EXPERIENCE_LEVELS = [
  { value: "Junior", label: "Junior (0-2 years)" },
  { value: "Mid", label: "Mid-Level (2-5 years)" },
  { value: "Senior", label: "Senior (5+ years)" },
];

const POSITIONS = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "UI/UX Designer",
  "Mobile Developer",
];

const EMPTY_FORM = {
  name: "",
  email: "",
  experience: "",
  position: "",
  cvLink: "",
  portfolioLink: "",
};

type Errors = Partial<Record<keyof typeof EMPTY_FORM, string>>;

export default function CareersPage() {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<FormStatus>(null);

  const update = (key: keyof typeof EMPTY_FORM, value: string) =>
    setFormData((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const { name, email, experience, position, cvLink } = formData;

    const nextErrors: Errors = {};
    if (!name.trim()) nextErrors.name = "Enter your full name.";
    if (!isEmail(email)) nextErrors.email = "Enter a valid email address.";
    if (!experience) nextErrors.experience = "Select your experience level.";
    if (!position) nextErrors.position = "Select a position.";
    if (!cvLink || !isHttpUrl(cvLink))
      nextErrors.cvLink = "Enter a valid link to your CV, starting with http or https.";
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus(null);
      focusFirstInvalid(form);
      return;
    }

    setLoading(true);
    setStatus(null);

    try {
      await addDoc(collection(db, "applications"), {
        ...formData,
        timestamp: serverTimestamp(),
        status: "new",
      });

      setStatus({ type: "success", text: "Application submitted successfully! Good luck." });
      setFormData(EMPTY_FORM);
    } catch (err) {
      console.error("Error submitting application:", err);
      setStatus({ type: "error", text: "Error submitting application. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar currentPath="/careers" />

      <main id="main" className="container career-layout">
        <SectionHeader
          level={1}
          eyebrow="Careers"
          title="Join Our Team"
          description="Build the future with us. We're looking for passionate problem solvers."
        />

        <section aria-label="Job application">
          <form className="card card-pad contact-form" onSubmit={handleSubmit} noValidate>
            <h2 className="form-title">Application form</h2>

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
                    onChange={(e) => update("name", e.target.value)}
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
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => update("email", e.target.value)}
                  />
                )}
              </Field>

              <Field label="Experience level" error={errors.experience}>
                {(control) => (
                  <select
                    {...control}
                    className="input"
                    value={formData.experience}
                    onChange={(e) => update("experience", e.target.value)}
                  >
                    <option value="" disabled>
                      Select experience
                    </option>
                    {EXPERIENCE_LEVELS.map((level) => (
                      <option key={level.value} value={level.value}>
                        {level.label}
                      </option>
                    ))}
                  </select>
                )}
              </Field>

              <Field label="Position applying for" error={errors.position}>
                {(control) => (
                  <select
                    {...control}
                    className="input"
                    value={formData.position}
                    onChange={(e) => update("position", e.target.value)}
                  >
                    <option value="" disabled>
                      Select position
                    </option>
                    {POSITIONS.map((position) => (
                      <option key={position} value={position}>
                        {position}
                      </option>
                    ))}
                  </select>
                )}
              </Field>

              <Field
                label="CV / resume link"
                hint="A shareable link from Google Drive, Dropbox, or similar."
                error={errors.cvLink}
                full
              >
                {(control) => (
                  <input
                    {...control}
                    type="url"
                    className="input"
                    placeholder="https://drive.google.com/file/d/..."
                    value={formData.cvLink}
                    onChange={(e) => update("cvLink", e.target.value)}
                  />
                )}
              </Field>

              <Field label="Portfolio link" optional full>
                {(control) => (
                  <input
                    {...control}
                    type="url"
                    className="input"
                    placeholder="https://yourportfolio.com"
                    value={formData.portfolioLink}
                    onChange={(e) => update("portfolioLink", e.target.value)}
                  />
                )}
              </Field>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
                {loading ? (
                  <>
                    <span className="spinner" aria-hidden="true" />
                    Submitting…
                  </>
                ) : (
                  "Submit application"
                )}
              </button>
            </div>

            {status ? (
              <Alert type={status.type} className="form-status">
                {status.text}
              </Alert>
            ) : null}
          </form>
        </section>
      </main>

      <Footer />
    </>
  );
}
