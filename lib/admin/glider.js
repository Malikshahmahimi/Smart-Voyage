// Liquid-glass "glider": the clear glass pill that slides under the active item of a group
// (sidebar, phone tab bar, lead filters, region tabs). The container holds one `.pill-glider`
// (or `.nav-glider` / `.tab-glider`) and the items; the item with class `active` is followed.
// Only transform / size are changed, so the browser moves it on the compositor (smooth at 60–120 fps).

const GLIDER = ':scope > .pill-glider, :scope > .nav-glider, :scope > .tab-glider';

/**
 * Moves the container's glider to its active item.
 * animate=false jumps there (first paint, resize) so the pill never "flies in" from the corner.
 */
export function placeGlider(container, animate = true) {
  if (!container) return;
  const g = container.querySelector(GLIDER);
  const t = container.querySelector(':scope > .active');
  if (!g || !t || !t.offsetParent) return; // hidden panel: nothing to measure yet

  const x = t.offsetLeft, y = t.offsetTop, w = t.offsetWidth, h = t.offsetHeight;
  const first = !g.classList.contains('ready');
  const moved = !first && (Number(g.dataset.x) !== x || Number(g.dataset.y) !== y);
  const jump = first || !animate;

  if (jump) g.style.transition = 'none';
  g.style.width = w + 'px';
  g.style.height = h + 'px';
  g.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  g.dataset.x = String(x);
  g.dataset.y = String(y);
  if (jump) {
    void g.offsetWidth; // apply the jump before turning transitions back on
    g.style.transition = '';
  }
  if (moved && animate) {
    // The liquid "swell" while it travels
    g.classList.remove('stretch');
    void g.offsetWidth;
    g.classList.add('stretch');
  }
  g.classList.add('ready');
  container.classList.add('has-glider');
}

/** Keeps a container's glider in place when its size changes (resize, fonts, panel shown). */
export function watchGlider(container) {
  if (!container || typeof ResizeObserver === 'undefined') return () => {};
  let frame = 0;
  const ro = new ResizeObserver(() => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => placeGlider(container, false));
  });
  ro.observe(container);
  return () => { cancelAnimationFrame(frame); ro.disconnect(); };
}
