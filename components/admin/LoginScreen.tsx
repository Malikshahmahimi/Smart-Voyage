export default function LoginScreen() {
  return (
    <div className="login-overlay" id="login-overlay">
      <form className="login-card glass" id="login-form" autoComplete="on">
        <span className="brand-mark brand-mark-lg" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 2L11 13" />
            <path d="M22 2l-7 20-4-9-9-4 20-7z" />
          </svg>
        </span>
        <h1>
          Smart <b>Voyage</b>
        </h1>
        <p>Sign in to the admin console</p>
        <label className="login-field">
          <span>Email</span>
          <input type="email" id="login-email" placeholder="name@example.com" autoComplete="username" required />
        </label>
        <label className="login-field">
          <span>Password</span>
          <input type="password" id="login-password" placeholder="••••••••" autoComplete="current-password" required />
        </label>
        <div className="login-error" id="login-error" role="alert" />
        <button type="submit" id="login-submit">Sign in</button>
        <small className="login-foot">Access is limited to Smart Voyage staff.</small>
      </form>
    </div>
  );
}
