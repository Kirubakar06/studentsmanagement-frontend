import { GraduationCap, LockKeyhole, Mail } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext.jsx";
import { signIn } from "../../services/authService.js";

export default function Login() {
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const formData = new FormData(event.currentTarget);
    try {
      const user = await signIn({ email: formData.get("email"), password: formData.get("password") });
      setUser(user);
      navigate("/dashboard", { replace: true });
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to sign in. Check that the backend is running and try again.");
    } finally {
      setLoading(false);
    }
  }
  return <main className="auth-page"><section className="auth-card"><div className="auth-brand"><span className="brand-symbol"><GraduationCap size={22} /></span><strong>EDUCARE</strong></div><span className="eyebrow">WELCOME BACK</span><h1>Sign in to your account</h1><p>Manage your institution from one place.</p><form onSubmit={handleSubmit}><label>Email address<span className="auth-input"><Mail size={17} /><input name="email" type="email" placeholder="you@institution.edu" autoComplete="username" required /></span></label><label>Password<span className="auth-input"><LockKeyhole size={17} /><input name="password" type="password" placeholder="Enter your password" autoComplete="current-password" minLength={12} required /></span></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="button button-primary auth-submit" disabled={loading}>{loading ? "Signing in..." : "Sign in"}</button></form><small className="auth-footer">Protected by EDUCARE · For authorized administrators only</small></section></main>;
}
