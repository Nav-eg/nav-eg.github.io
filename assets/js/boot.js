/* NAV — boot */
(function () {
  'use strict';
  var N = window.__NAV;

  if (!location.hash) location.replace('#/splash');

  /* the film must play without anything competing for the network or the
     main thread, so the worker is registered after the splash has had its turn */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      var onSplash = (location.hash || '#/splash').indexOf('/splash') >= 0;
      setTimeout(function () {
        navigator.serviceWorker.register('sw.js').catch(function () {});
      }, onSplash ? 12000 : 0);
    });
  }

  N.render();
})();
