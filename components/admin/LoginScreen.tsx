export default function LoginScreen() {
  return (
    <div className="login-overlay" id="login-overlay">
      <form className="login-card" id="login-form" autoComplete="on">
        <h1>
          SMART
          <span>VOYAGE</span>
          {" Admin"}
        </h1>
        <p>Sign in with your admin email and password to manage leads and bookings.</p>
        <input type="email" id="login-email" placeholder="Email" autoComplete="username" required />
        <input type="password" id="login-password" placeholder="Password" autoComplete="current-password" required />
        <div className="login-error" id="login-error" />
        <button type="submit" id="login-submit">Log in</button>
      </form>
    </div>
  );
}
