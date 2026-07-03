"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Dummy frontend — no backend. Any credentials (or none) sign you in.
    router.push("/");
  };

  return (
    <div id="main">
      <main className="oh-auth">
        <div className="oh-auth-card mb-4">
          <h1 className="oh-onboarding-card__title oh-onboarding-card__title--h2 text-center my-3">
            Sign In
          </h1>
          <p className="text-muted text-center">
            Please login to access the dashboard.
          </p>
          <form method="post" className="oh-form-group" onSubmit={handleSubmit}>
            <div className="oh-input-group">
              <label className="oh-label" htmlFor="username">
                Username
              </label>
              <input
                type="text"
                id="username"
                name="username"
                className="oh-input w-100"
                placeholder="e.g. adam.luis@horilla.com"
                defaultValue="adam.luis@horilla.com"
              />
            </div>
            <div className="oh-input-group">
              <label className="oh-label" htmlFor="password">
                Password
              </label>
              <div className="oh-password-input-container">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  className="oh-input oh-input--password w-100"
                  placeholder="Use alphanumeric characters"
                  defaultValue="demo1234"
                />
                <button
                  type="button"
                  className="oh-btn oh-btn--transparent oh-password-input--toggle"
                  onClick={() => setShowPassword((v) => !v)}
                >
                  <ion-icon name={showPassword ? "eye-off-outline" : "eye-outline"} />
                </button>
              </div>
            </div>
            <button
              type="submit"
              className="oh-btn oh-onboarding-card__button mt-4 oh-btn--secondary oh-btn--shadow w-100 mb-4"
              role="button"
            >
              <ion-icon class="me-2" name="lock-closed-outline" />
              Secure Sign-in
            </button>
            <small className="text-center">
              <a href="#" className="oh-link oh-link--secondary justify-content-center">
                Forgot password?
              </a>
            </small>
          </form>
        </div>
        <div style={{ display: "contents" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/ohr/images/ui/auth-logo.png"
            alt="Horilla"
            style={{ opacity: 0.9, width: "200px", height: "auto" }}
          />
        </div>
      </main>
    </div>
  );
}
