// FAC-Frontend · delivery probe v1. Attach only to the requesting script.
(() => {
  'use strict';
  const script = document.currentScript;
  if (!script) return;
  script.facProbe = Object.freeze({
    protocol: 1,
    mount(root) {
      const mark = document.createElement('button');
      mark.type = 'button';
      mark.className = 'fac-seal';
      mark.setAttribute('aria-label', '翻转徽记');
      function render(reverse) {
        mark.setAttribute('aria-pressed', String(reverse));
        mark.textContent = reverse ? '☾　月相' : '✧　星相';
      }
      function flip() {
        render(mark.getAttribute('aria-pressed') !== 'true');
      }
      render(false);
      mark.addEventListener('click', flip);
      root.replaceChildren(mark);
      return () => {
        mark.removeEventListener('click', flip);
        mark.remove();
      };
    }
  });
})();
