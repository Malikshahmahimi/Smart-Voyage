// Easter egg animation.

export function initEasterEgg() {
  // ===== EASTER EGG — Business Class =====
  (function initPremiumEasterEgg() {
    const logo = document.querySelector('.p-topbar-logo');
    if (!logo) return;

    let isActive = false;

    // Inject HTML
    const eggHTML = `
    <div id="prem-ee-overlay" style="
      position:fixed;inset:0;z-index:9998;pointer-events:none;
      background:rgba(0,0,0,0);
      backdrop-filter:blur(0px);
      transition:all 0.6s cubic-bezier(0.4,0,0.2,1);
    "></div>

    <div id="prem-ee-plane" style="
      position:fixed;font-size:2.5rem;z-index:9999;
      top:60%;left:-150px;pointer-events:none;display:none;
      background:linear-gradient(135deg,#ffe8a3 0%,#c4956a 50%,#a57a52 100%);
      -webkit-background-clip:text;-webkit-text-fill-color:transparent;
      background-clip:text;
      filter:drop-shadow(0 0 15px rgba(196,149,106,0.9)) drop-shadow(0 0 30px rgba(196,149,106,0.5));
      will-change:transform,left,top;
    ">✈</div>

    <div id="prem-ee-trail" style="
      position:fixed;top:0;left:0;width:100%;height:100%;
      pointer-events:none;z-index:9997;
    "></div>

    <div id="prem-ee-message" style="
      position:fixed;top:50%;left:50%;
      transform:translate(-50%,-50%) scale(0.5);
      z-index:9999;text-align:center;
      opacity:0;pointer-events:none;
      transition:all 0.5s cubic-bezier(0.34,1.56,0.64,1);
    ">
      <div id="prem-ee-icon" style="
        font-size:3.5rem;margin-bottom:1rem;
        display:inline-block;
        animation:premEggGlobe 6s linear infinite;
      "><svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="#c4956a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg></div>
      <h2 style="
        font-family:'Playfair Display',serif;
        font-size:clamp(1.8rem,4vw,3rem);
        font-weight:800;
        background:linear-gradient(135deg,#ffe8a3,#c4956a,#a57a52);
        -webkit-background-clip:text;-webkit-text-fill-color:transparent;
        background-clip:text;margin-bottom:0.75rem;
      ">The World Awaits!</h2>
      <p style="font-size:1rem;color:rgba(255,255,255,0.7);margin-bottom:0.5rem;">
        Every great journey begins in Business Class
      </p>
      <span style="
        font-family:'Playfair Display',serif;
        font-size:0.9rem;font-style:italic;
        color:#c4956a;opacity:0.85;
      ">— Smart Voyage Premium</span>
    </div>
  `;

    const wrapper = document.createElement('div');
    wrapper.id = 'prem-easter-egg';
    wrapper.style.display = 'none';
    wrapper.innerHTML = eggHTML;
    document.body.appendChild(wrapper);

    // Inject keyframes
    const style = document.createElement('style');
    style.textContent = `
    @keyframes premEggGlobe {
      0%   { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    @keyframes premEggFly {
      0%   { left:-150px; top:65%; opacity:0; transform:rotate(-5deg) scale(0.6); }
      10%  { opacity:1; }
      28%  { left:22%; top:55%; transform:rotate(-10deg) scale(1.05); }
      50%  { left:45%; top:43%; transform:rotate(-10deg) scale(1.15); }
      72%  { left:68%; top:30%; transform:rotate(-8deg) scale(1.05); opacity:1; }
      88%  { opacity:0.6; }
      100% { left:115%; top:18%; opacity:0; transform:rotate(-4deg) scale(0.8); }
    }
    @keyframes premStarFall {
      0%   { opacity:1; transform:translateY(0) scale(1) rotate(0deg); }
      100% { opacity:0; transform:translateY(50px) scale(0) rotate(180deg); }
    }
    @keyframes premCloudFade {
      0%   { opacity:0.8; transform:scale(0.3) translateX(0); }
      40%  { opacity:0.5; transform:scale(1) translateX(-15px); }
      100% { opacity:0;   transform:scale(1.5) translateX(-40px); }
    }
  `;
    document.head.appendChild(style);

    const overlay = document.getElementById('prem-ee-overlay');
    const plane = document.getElementById('prem-ee-plane');
    const message = document.getElementById('prem-ee-message');
    const trail = document.getElementById('prem-ee-trail');

    logo.addEventListener('click', (e) => {
      e.preventDefault();
      if (!isActive) {
        isActive = true;
        triggerEgg();
      }
    });

    function triggerEgg() {
      wrapper.style.display = 'block';

      // Dim overlay
      setTimeout(() => {
        overlay.style.pointerEvents = 'all';
        overlay.style.background = 'rgba(0,0,0,0.75)';
        overlay.style.backdropFilter = 'blur(18px)';
      }, 50);

      // Fly plane
      setTimeout(() => {
        plane.style.display = 'block';
        plane.style.animation = 'premEggFly 3.2s cubic-bezier(0.45,0.05,0.55,0.95) forwards';
        spawnStars();
      }, 250);

      // Show message
      setTimeout(() => {
        message.style.opacity = '1';
        message.style.pointerEvents = 'all';
        message.style.transform = 'translate(-50%,-50%) scale(1)';
      }, 1900);

      overlay.addEventListener('click', dismissEgg);
      message.addEventListener('click', dismissEgg);
    }

    function dismissEgg() {
      message.style.opacity = '0';
      message.style.transform = 'translate(-50%,-50%) scale(0.5)';
      message.style.pointerEvents = 'none';
      overlay.style.background = 'rgba(0,0,0,0)';
      overlay.style.backdropFilter = 'blur(0px)';
      overlay.style.pointerEvents = 'none';
      plane.style.display = 'none';
      plane.style.animation = '';
      trail.innerHTML = '';

      setTimeout(() => {
        wrapper.style.display = 'none';
        isActive = false;
      }, 650);
    }

    function spawnStars() {
      const goldColors = ['#ffe8a3', '#c4956a', '#a57a52', '#fff3cc', '#e8c87a'];
      const starChars = ['✦', '✧', '★', '✵', '✴', '⋆'];

      // Gold star burst
      for (let i = 0; i < 28; i++) {
        setTimeout(() => {
          const star = document.createElement('div');
          const size = Math.random() * 10 + 4;
          star.style.cssText = `
          position:fixed;
          font-size:${size}px;
          color:${goldColors[Math.floor(Math.random() * goldColors.length)]};
          left:${Math.random() * 100}vw;
          top:${Math.random() * 65 + 10}vh;
          pointer-events:none;
          z-index:9997;
          filter:drop-shadow(0 0 6px rgba(196,149,106,0.9));
          animation:premStarFall ${Math.random() * 1.5 + 0.8}s ease-out forwards;
        `;
          star.innerHTML = starChars[Math.floor(Math.random() * starChars.length)];
          trail.appendChild(star);
        }, i * 70);
      }

      // Gold cloud puffs from plane tail
      const planeEl = document.getElementById('prem-ee-plane');
      let cloudCount = 0;
      const cloudInterval = setInterval(() => {
        if (cloudCount > 20) { clearInterval(cloudInterval); return; }
        const rect = planeEl.getBoundingClientRect();
        const cloud = document.createElement('div');
        const size = Math.random() * 24 + 14;
        const offsetY = (Math.random() - 0.5) * 12;
        cloud.style.cssText = `
        position:fixed;
        left:${rect.left + 8}px;
        top:${rect.top + rect.height / 2 + offsetY}px;
        width:${size}px;height:${size * 0.6}px;
        background:rgba(196,149,106,0.2);
        border-radius:50%;
        pointer-events:none;z-index:9996;
        filter:blur(5px);
        animation:premCloudFade ${Math.random() * 0.7 + 1}s ease-out forwards;
      `;
        trail.appendChild(cloud);
        cloudCount++;
      }, 130);
    }
  })();
}
