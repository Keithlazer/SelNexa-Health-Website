/*
 * Home page hero: animated contour lines (December 2026).
 * Loads /js/vendor/topographic-flow.js only on a wide screen with WebGL 2, when the visitor has
 * not asked for reduced motion or data saving, and not on a 2G connection. Everyone else keeps
 * the still navy background. Built from tools/topographic-hero/.
 */
(function () {
  'use strict';
  if (!document.querySelector('.hero--home .hero-background')) return;
  if (!window.matchMedia || !window.matchMedia('(min-width: 1024px)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var connection = navigator.connection;
  if (connection && (connection.saveData || /(^|-)2g$/.test(connection.effectiveType || ''))) return;
  try {
    if (!document.createElement('canvas').getContext('webgl2')) return;
  } catch (error) {
    return;
  }
  var start = function () {
    var script = document.createElement('script');
    script.src = '/js/vendor/topographic-flow.js?v=e6d49fb60b';
    script.async = true;
    document.body.appendChild(script);
  };
  // After the page has loaded, so the contours never delay the first paint.
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
})();
