import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
} from "firebase/auth";

import { auth, provider } from "../firebase";

export default function Login() {
  const navigate = useNavigate();

  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);

  const update = (key) => (e) =>
    setForm((currentForm) => ({
      ...currentForm,
      [key]: e.target.value,
    }));

  const handleSubmit = async () => {
    if (!form.email || (mode !== "forgot" && !form.password)) {
      setMsg({
        type: "error",
        text: "Please fill all required fields.",
      });

      return;
    }

    setLoading(true);
    setMsg(null);

    try {
      if (mode === "forgot") {
        await sendPasswordResetEmail(auth, form.email);

        setMsg({
          type: "ok",
          text: "Password reset link sent.",
        });
      } else if (mode === "signup") {
        const credential = await createUserWithEmailAndPassword(
          auth,
          form.email,
          form.password,
        );

        if (form.name) {
          await updateProfile(credential.user, {
            displayName: form.name,
          });
        }

        navigate("/dashboard");
      } else {
        await signInWithEmailAndPassword(auth, form.email, form.password);

        navigate("/dashboard");
      }
    } catch (error) {
      setMsg({
        type: "error",
        text: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setLoading(true);
    setMsg(null);

    try {
      await signInWithPopup(auth, provider);

      navigate("/dashboard");
    } catch (error) {
      setMsg({
        type: "error",
        text: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const title = {
    login: "Sign in",
    signup: "Create account",
    forgot: "Reset password",
  }[mode];

  return (
    <main className="login-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: 'Inter', sans-serif;
          background: #050816;
        }

        .login-page {
          min-height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 32px;
          background: #050816;
          color: white;
        }

        .login-box {
          width: min(440px, 100%);
        }

        .brand {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-bottom: 28px;
        }

        .brand-icon {
          width: 44px;
          height: 44px;
          border-radius: 14px;
          background: linear-gradient(135deg,#7C3AED,#3B82F6);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 17px;
          font-weight: 800;
        }

        .brand-name {
          color: white;
          font-size: 20px;
          font-weight: 800;
        }

        .form-card {
          border-radius: 24px;
          padding: 30px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
        }

        .form-card h1 {
          color: white;
          font-size: 32px;
          font-weight: 800;
          margin: 0 0 8px;
          letter-spacing: 0;
          text-align: center;
        }

        .form-card p {
          color: #A7ADBC;
          font-size: 14px;
          line-height: 1.6;
          margin: 0 0 24px;
          text-align: center;
        }

        .form-stack {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .google-btn,
        .submit-btn {
          width: 100%;
          height: 54px;
          border-radius: 14px;
          color: white;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
        }

        .google-btn {
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.04);
        }

        .submit-btn {
          border: none;
          background: linear-gradient(135deg,#7C3AED,#3B82F6);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }

        .google-btn:disabled,
        .submit-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .divider {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #8D94A6;
          font-size: 12px;
        }

        .divider::before,
        .divider::after {
          content: "";
          height: 1px;
          flex: 1;
          background: rgba(255,255,255,0.08);
        }

        .field {
          display: flex;
          flex-direction: column;
          gap: 8px;
          text-align: left;
        }

        .field label {
          color: #A7ADBC;
          font-size: 12px;
          font-weight: 700;
        }

        .field input {
          width: 100%;
          height: 52px;
          border-radius: 14px;
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.035);
          color: white;
          font-size: 14px;
          outline: none;
          padding: 0 15px;
        }

        .field input:focus {
          border-color: rgba(124,58,237,0.7);
        }

        .forgot-row {
          display: flex;
          justify-content: flex-end;
        }

        .link-btn {
          background: none;
          border: none;
          color: #A7ADBC;
          cursor: pointer;
          font-size: 13px;
        }

        .link-btn:hover,
        .mode-switch button:hover {
          color: white;
        }

        .spinner {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          border: 2px solid rgba(255,255,255,0.25);
          border-top-color: white;
          animation: spin 0.75s linear infinite;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        .msg {
          border-radius: 14px;
          padding: 13px;
          font-size: 13px;
          line-height: 1.5;
        }

        .msg.error {
          color: #FCA5A5;
          background: rgba(239,68,68,0.1);
          border: 1px solid rgba(239,68,68,0.2);
        }

        .msg.ok {
          color: #6EE7B7;
          background: rgba(16,185,129,0.1);
          border: 1px solid rgba(16,185,129,0.2);
        }

        .mode-switch {
          margin-top: 22px;
          color: #A7ADBC;
          font-size: 13px;
          text-align: center;
        }

        .mode-switch button {
          margin-left: 5px;
          background: none;
          border: none;
          color: white;
          cursor: pointer;
          font-weight: 700;
        }

        @media(max-width: 520px) {
          .login-page {
            padding: 18px;
          }

          .form-card {
            padding: 24px 18px;
          }
        }
      `}</style>

      <section className="login-box">
        <div className="brand">
          <div className="brand-icon">DQ</div>
          <div className="brand-name">DigiQuest Studio</div>
        </div>

        <div className="form-card">
          <h1>{title}</h1>

          <p>
            {mode === "login" && "Sign in to continue."}
            {mode === "signup" && "Create an account to analyze scripts."}
            {mode === "forgot" && "Enter your email to reset your password."}
          </p>

          <div className="form-stack">
            {mode !== "forgot" && (
              <>
                <button
                  className="google-btn"
                  onClick={handleGoogle}
                  disabled={loading}
                >
                  Continue with Google
                </button>

                <div className="divider">or</div>
              </>
            )}

            {mode === "signup" && (
              <div className="field">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Jane Smith"
                  value={form.name}
                  onChange={update("name")}
                />
              </div>
            )}

            <div className="field">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={update("email")}
              />
            </div>

            {mode !== "forgot" && (
              <div className="field">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="Enter password"
                  value={form.password}
                  onChange={update("password")}
                />
              </div>
            )}

            {mode === "login" && (
              <div className="forgot-row">
                <button
                  className="link-btn"
                  onClick={() => {
                    setMode("forgot");
                    setMsg(null);
                  }}
                >
                  Forgot password?
                </button>
              </div>
            )}

            <button
              className="submit-btn"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? (
                <>
                  <div className="spinner"></div>
                  Processing...
                </>
              ) : mode === "login" ? (
                "Sign In"
              ) : mode === "signup" ? (
                "Create Account"
              ) : (
                "Send Reset Link"
              )}
            </button>

            {msg && <div className={`msg ${msg.type}`}>{msg.text}</div>}
          </div>
        </div>

        <div className="mode-switch">
          {mode === "login" && (
            <>
              Don't have an account?
              <button
                onClick={() => {
                  setMode("signup");
                  setMsg(null);
                }}
              >
                Sign up
              </button>
            </>
          )}

          {mode === "signup" && (
            <>
              Already have an account?
              <button
                onClick={() => {
                  setMode("login");
                  setMsg(null);
                }}
              >
                Sign in
              </button>
            </>
          )}

          {mode === "forgot" && (
            <>
              Remembered it?
              <button
                onClick={() => {
                  setMode("login");
                  setMsg(null);
                }}
              >
                Back to sign in
              </button>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
