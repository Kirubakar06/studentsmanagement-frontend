import { useState } from "react";
import { ArrowRight, Eye, EyeOff, GraduationCap, LockKeyhole, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { signIn } from "../../services/authService.js";

const workspaceFeatures = [
  { icon: GraduationCap, label: "Student records" },
  { icon: Sparkles, label: "Academic workflows" },
  { icon: ShieldCheck, label: "Secure administration" },
];

export default function Login() {
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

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

  return (
    <main className="login-page">
      <section className="login-shell" aria-label="EDUCARE administrator sign in">
        <aside className="login-showcase">
          <div className="login-brand">
            <span className="login-brand-mark"><GraduationCap size={23} strokeWidth={2.2} /></span>
            <span><strong>EDUCARE</strong><small>STUDENT MANAGEMENT</small></span>
          </div>

          <div className="login-showcase-copy">
            <span className="login-kicker"><Sparkles size={14} /> YOUR CAMPUS, IN SYNC</span>
            <h2>Bring your institution into focus.</h2>
            <p>One calm, connected workspace for the people and work that move your campus forward.</p>
            <ul className="login-features">
              {workspaceFeatures.map(({ icon: Icon, label }) => <li key={label}><span><Icon size={16} /></span>{label}</li>)}
            </ul>
          </div>

          <div className="login-preview" aria-hidden="true">
            <div className="login-preview-top"><span><i /><i /><i /></span><small>INSTITUTION OVERVIEW</small><span className="login-preview-tag">EDUCARE</span></div>
            <div className="login-preview-main">
              <div><small>YOUR WORKSPACE</small><strong>Everything, together.</strong></div>
              <div className="login-preview-icon"><GraduationCap size={19} /></div>
            </div>
            <div className="login-preview-grid">
              <span><i><GraduationCap size={14} /></i>Students</span>
              <span><i><Sparkles size={14} /></i>Academics</span>
              <span><i><ShieldCheck size={14} /></i>Administration</span>
            </div>
            <div className="login-preview-bars"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
          </div>

          <div className="login-showcase-footer"><ShieldCheck size={15} /><span>Thoughtful tools for better campus days.</span></div>
        </aside>

        <section className="login-panel">
          <div className="login-panel-heading">
            <span className="login-welcome">WELCOME BACK</span>
            <h1>Sign in to your account</h1>
            <p>Enter your administrator credentials to continue.</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="login-field">
              <label htmlFor="login-email">Email address</label>
              <span className="login-input-wrap">
                <Mail size={18} aria-hidden="true" />
                <input id="login-email" name="email" type="email" placeholder="you@institution.edu" autoComplete="username" required />
              </span>
            </div>

            <div className="login-field">
              <div className="login-password-label"><label htmlFor="login-password">Password</label><Link to="/forgot-password">Forgot password?</Link></div>
              <span className="login-input-wrap">
                <LockKeyhole size={18} aria-hidden="true" />
                <input id="login-password" name="password" type={showPassword ? "text" : "password"} placeholder="Enter your password" autoComplete="current-password" minLength={12} required />
                <button className="login-visibility" type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword}>
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </span>
            </div>

            {error && <div className="login-error" role="alert">{error}</div>}

            <button className="login-submit" type="submit" disabled={loading}>
              {loading ? <><span className="login-spinner" aria-hidden="true" />Signing in securely...</> : <>Sign in to EDUCARE<ArrowRight size={17} /></>}
            </button>
          </form>

          <div className="login-security"><ShieldCheck size={16} /><span>Your account is protected with secure administrator access.</span></div>
          <p className="login-help">Need access? Contact your institution administrator.</p>
        </section>
      </section>
    </main>
  );
}
