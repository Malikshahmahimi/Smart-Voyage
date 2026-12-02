export default function GlassToggle() {
  return (
    <div className="glass-toggle" id="class-toggle" data-active="business">
      <a href="/" className="glass-toggle-btn active">Business</a>
      <a href="/economy" className="glass-toggle-btn">Economy</a>
      <div className="glass-toggle-slider" />
    </div>
  );
}
