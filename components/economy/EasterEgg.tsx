import { IconGlobe } from '@/components/shared/Icons';

export default function EasterEgg() {
  return (
    <div id="easter-egg" style={{ display: "none" }}>
      <div id="ee-overlay" />
      <div id="ee-plane">✈</div>
      <div id="ee-trail" />
      <div id="ee-message">
        <div id="ee-msg-icon"><IconGlobe /></div>
        <h2>The World Awaits!</h2>
        <p>Every great journey begins with a single click</p>
        <span id="ee-tagline">— Smart Voyage</span>
      </div>
    </div>
  );
}
