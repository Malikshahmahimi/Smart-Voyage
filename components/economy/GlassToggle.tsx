export default function GlassToggle() {
  return (
    <div className="glass-toggle" id="class-toggle" data-active="economy">
      <a href="/" className="glass-toggle-btn">Business</a>
      <a href="/economy" className="glass-toggle-btn active">Economy</a>
      <div className="glass-toggle-slider" />
    </div>
  );
}
