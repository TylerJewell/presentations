/* Hairline icons the slides share, drawn in currentColor on a 48 x 48 grid. Icons.idea is the light bulb of the
   ideation plain (website/demo/every-idea/lib/plain.js), unlit: an outlined glass over a banded cap. Icons.system is
   an existing system: a server rack of three bays, each with a slot and a status light. Each returns an inline <svg>
   h pixels high. */
(function () {
  const I = (window.Icons = {});
  const svg = (h, body) => `<svg class="ic" viewBox="0 0 48 48" width="${h}" height="${h}" aria-hidden="true" style="flex:none;overflow:visible">${body}</svg>`;
  I.idea = (h) => svg(h, '<g fill="currentColor"><rect x="19.4" y="32" width="9.2" height="1.8"/><rect x="19.4" y="34.8" width="9.2" height="1.6"/>'
    + '<rect x="19.4" y="37.4" width="9.2" height="2.1"/><rect x="21.8" y="39.5" width="4.4" height="2.2"/></g>'
    + '<circle cx="24" cy="21" r="11" fill="none" stroke="currentColor" stroke-width="2"/>');
  I.system = (h) => svg(h, '<g fill="none" stroke="currentColor" stroke-width="2"><rect x="11" y="6" width="26" height="36" rx="2.5"/>'
    + '<line x1="11" y1="18" x2="37" y2="18"/><line x1="11" y1="30" x2="37" y2="30"/>'
    + '<line x1="16" y1="12" x2="25" y2="12"/><line x1="16" y1="24" x2="25" y2="24"/><line x1="16" y1="36" x2="25" y2="36"/></g>'
    + '<g fill="currentColor"><circle cx="31.5" cy="12" r="1.7"/><circle cx="31.5" cy="24" r="1.7"/><circle cx="31.5" cy="36" r="1.7"/></g>');
})();
