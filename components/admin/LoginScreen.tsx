"use client";

import { useState } from "react";
import Link from "next/link";
import Brand from "@/components/ui/Brand";
import Field from "@/components/ui/Field";
import Icon from "@/components/ui/Icon";

interface LoginScreenProps {
  email: string;
  password: string;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  loading: boolean;
}

export default function LoginScreen({
  email,
  password,
  onEmailChange,
  onPasswordChange,
  onSubmit,
  loading,
}: LoginScreenProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main id="main" className="login-screen">
      <div className="card login-card">
        <div className="login-header">
          <Brand />
          <h1>Sign in to Admin</h1>
          <p>Manage messages, consultations, and job applications.</p>
        </div>

        <form onSubmit={onSubmit} className="form-grid">
          <Field label="Email">
            {(control) => (
              <input
                {...control}
                type="email"
                className="input"
                autoComplete="username"
                placeholder="arrows.info.company@gmail.com"
                value={email}
                onChange={(e) => onEmailChange(e.target.value)}
                required
              />
            )}
          </Field>

          <Field label="Password">
            {(control) => (
              <div className="password-field">
                <input
                  {...control}
                  type={showPassword ? "text" : "password"}
                  className="input"
                  autoComplete="current-password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => onPasswordChange(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="icon-btn icon-btn--sm icon-btn--plain"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                >
                  <Icon name={showPassword ? "eyeOff" : "eye"} size={18} />
                </button>
              </div>
            )}
          </Field>

          <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={loading}>
            {loading ? (
              <>
                <span className="spinner" aria-hidden="true" />
                Signing in…
              </>
            ) : (
              "Sign in"
            )}
          </button>
        </form>

        <div className="login-footer">
          <Link href="/" className="text-link text-link--icon">
            <Icon name="arrowLeft" size={14} />
            Return to main site
          </Link>
        </div>
      </div>
    </main>
  );
}
