import { useState } from "react";
import { ArrowLeft, CheckCircle2, GraduationCap, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export default function ForgotPassword() {
  const [sent, setSent] = useState(false);
  return <main className="auth-page"><section className="auth-card"><div className="auth-brand"><span className="brand-symbol"><GraduationCap size={22} /></span><strong>EDUCARE</strong></div><span className="eyebrow">ACCOUNT RECOVERY</span><h1>Reset your password</h1><p>Enter your administrator email and we’ll send password reset instructions.</p><form onSubmit={(event) => { event.preventDefault(); setSent(true); }}><label>Email address<span className="auth-input"><Mail size={17} /><input type="email" placeholder="you@institution.edu" required /></span></label><button className="button button-primary auth-submit">{sent ? <><CheckCircle2 size={16} />Reset instructions sent</> : "Send reset link"}</button></form>{sent && <p className="auth-success" role="status">If this email is registered, reset instructions are on their way.</p>}<Link className="auth-back" to="/login"><ArrowLeft size={15} />Back to sign in</Link></section></main>;
}
