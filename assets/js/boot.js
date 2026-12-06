/* NAV — boot */
(function () {
  'use strict';
  var N = window.__NAV;

  if (!location.hash) location.replace('#/splash');

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }

  N.render();
})();
