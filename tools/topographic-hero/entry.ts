/*
 * Animated contour lines behind the home page hero (December 2026).
 * The engine is ReactDrops Topographic Flow (ReactDrops Component License 1.0), used without React.
 * Its source is not kept in this public repository: the licence allows it inside a finished site,
 * not republished on its own. build.mjs reads it from the private Platform repository
 * (frontend/src/vendor/reactdrops/topographic-flow) and writes /js/vendor/topographic-flow.js,
 * which /js/home/topographic-hero.js loads only when the device can afford it.
 */
import { createTopographicRenderer } from 'reactdrops-topographic/topographic-renderer';
import { topographicDefaults } from 'reactdrops-topographic/topographic-presets';

(() => {
  const host = document.querySelector<HTMLElement>('.hero--home .hero-background');
  if (!host || host.querySelector('canvas[data-topo]')) return;
  const canvas = document.createElement('canvas');
  canvas.dataset.topo = '';
  canvas.setAttribute('aria-hidden', 'true');
  // Styles set from script: the site's CSP blocks style attributes in HTML, not the CSSOM.
  Object.assign(canvas.style, {
    position: 'absolute',
    inset: '0',
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    // Black in the canvas disappears in "screen", so only the lines show over the navy.
    mixBlendMode: 'screen',
    opacity: '0',
    transition: 'opacity 1.6s ease',
  });
  host.append(canvas);
  createTopographicRenderer(
    canvas,
    host,
    {
      ...topographicDefaults,
      scale: 340,
      density: 5,
      speed: 0.6,
      lineWidth: 1,
      opacity: 0.5,
      paused: false,
      lineColor: 'rgb(255 255 255 / 0.65)',
      accentColor: 'rgb(0 180 216)',
      lineStyle: 'solid',
      hover: 0.5,
      hoverEffect: 'rings',
      grain: 0,
      gradientColors: [],
      gradientDiffusion: 0,
      backgroundColor: 'rgb(0 0 0)',
    },
    undefined,
    () => {
      canvas.style.opacity = '0.6';
    },
  );
})();
