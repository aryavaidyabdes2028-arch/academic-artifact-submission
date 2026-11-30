/* Discreet "back to portal" link, added to each artifact for the GitHub Pages deployment.
   It is the only addition made to the original artifact pages. Remove this script tag to restore the original exactly. */
(function () {
  var a = document.createElement('a');
  a.href = '../../';
  a.textContent = '← All artifacts';
  a.setAttribute('aria-label', 'Back to the submission portal');
  a.style.cssText = [
    'position:fixed', 'left:50%', 'top:max(8px, env(safe-area-inset-top, 0px))', 'transform:translateX(-50%)',
    'z-index:2147483000', 'padding:5px 11px', 'border-radius:999px',
    'font:500 11px/1.2 -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif',
    'letter-spacing:.01em', 'color:#1d1d1f', 'background:rgba(255,255,255,.72)',
    '-webkit-backdrop-filter:blur(10px)', 'backdrop-filter:blur(10px)',
    'border:1px solid rgba(0,0,0,.08)', 'text-decoration:none', 'opacity:.55',
    'transition:opacity .2s ease'
  ].join(';');
  a.addEventListener('mouseenter', function () { a.style.opacity = '1'; });
  a.addEventListener('mouseleave', function () { a.style.opacity = '.55'; });
  a.addEventListener('focus', function () { a.style.opacity = '1'; });
  a.addEventListener('blur', function () { a.style.opacity = '.55'; });
  function add() { document.body.appendChild(a); }
  if (document.body) add(); else document.addEventListener('DOMContentLoaded', add);
})();
