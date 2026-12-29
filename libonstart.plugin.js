/**
 * @name Library On Start
 * @description Redirects initial Board (#/) load to Library (#/library).
 * @version 1.0.0
 * @author jusastronomer
 */

(() => {
  const TARGET = '#/library';
    let handledInitialRoute = false;

  const maybeRedirect = () => {
    if (handledInitialRoute) return;

    const hash = window.location.hash;
    if (hash === '' || hash === '#' || hash === '#/') {
      handledInitialRoute = true;
      window.location.replace(TARGET);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', maybeRedirect, { once: true });
  } else {
    maybeRedirect();
  }

  window.addEventListener('hashchange', () => {
    handledInitialRoute = true;
  }, { once: true });
})();
