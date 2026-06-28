/* =====================================================================
   IC3 Spark — Shared deck bootstrap
   Initializes Reveal.js, injects the Sparky mascot + brand strip,
   then starts the quiz engine.
   Load AFTER reveal.js and ic3-quiz.js.
   ===================================================================== */
(function () {
  'use strict';

  /* ---- Sparky the friendly robot (inline SVG) ---- */
  var SPARKY = [
    '<svg class="sparky-svg" viewBox="0 0 200 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sparky the robot">',
      '<defs>',
        '<linearGradient id="spkBody" x1="0" y1="0" x2="0" y2="1">',
          '<stop offset="0" stop-color="#3fb968"/><stop offset="1" stop-color="#1f7a3c"/>',
        '</linearGradient>',
        '<linearGradient id="spkHead" x1="0" y1="0" x2="0" y2="1">',
          '<stop offset="0" stop-color="#5fd189"/><stop offset="1" stop-color="#2e9e4f"/>',
        '</linearGradient>',
      '</defs>',
      // antenna + spark bolt
      '<line x1="100" y1="34" x2="100" y2="14" stroke="#1f7a3c" stroke-width="6" stroke-linecap="round"/>',
      '<path class="bolt" d="M100 0 l-11 16 h8 l-6 14 18 -18 h-8 z" fill="#ffd23f" stroke="#e6a700" stroke-width="2" stroke-linejoin="round"/>',
      // head
      '<rect x="44" y="34" width="112" height="92" rx="26" fill="url(#spkHead)" stroke="#1f7a3c" stroke-width="4"/>',
      // ears
      '<circle class="ear" cx="40" cy="80" r="10" fill="#ffd23f"/>',
      '<circle class="ear" cx="160" cy="80" r="10" fill="#ffd23f"/>',
      // face screen
      '<rect x="58" y="50" width="84" height="58" rx="16" fill="#eafff2"/>',
      // eyes
      '<circle class="eye" cx="84" cy="78" r="11" fill="#243b53"/>',
      '<circle cx="87" cy="74" r="3.5" fill="#fff"/>',
      '<circle class="eye" cx="116" cy="78" r="11" fill="#243b53"/>',
      '<circle cx="119" cy="74" r="3.5" fill="#fff"/>',
      // cheeks
      '<circle cx="68" cy="96" r="6" fill="#ff9bbd" opacity=".8"/>',
      '<circle cx="132" cy="96" r="6" fill="#ff9bbd" opacity=".8"/>',
      // smile
      '<path d="M86 97 q14 12 28 0" fill="none" stroke="#243b53" stroke-width="4" stroke-linecap="round"/>',
      // neck
      '<rect x="92" y="124" width="16" height="12" fill="#1f7a3c"/>',
      // body
      '<rect x="54" y="134" width="92" height="74" rx="22" fill="url(#spkBody)" stroke="#1f7a3c" stroke-width="4"/>',
      // chest spark
      '<path class="bolt" d="M104 146 l-14 22 h10 l-6 18 22 -26 h-10 z" fill="#ffd23f" stroke="#e6a700" stroke-width="2" stroke-linejoin="round"/>',
      // arms
      '<rect x="34" y="146" width="18" height="40" rx="9" fill="#2e9e4f" stroke="#1f7a3c" stroke-width="3"/>',
      '<rect x="148" y="146" width="18" height="40" rx="9" fill="#2e9e4f" stroke="#1f7a3c" stroke-width="3"/>',
      // feet
      '<rect x="66" y="206" width="26" height="16" rx="8" fill="#1f7a3c"/>',
      '<rect x="108" y="206" width="26" height="16" rx="8" fill="#1f7a3c"/>',
    '</svg>'
  ].join('');

  function injectSparky() {
    var holders = document.querySelectorAll('[data-sparky]');
    holders.forEach(function (h) {
      var size = h.getAttribute('data-sparky') || 'md';
      h.classList.add('sparky', size);
      h.innerHTML = SPARKY;
    });
  }

  function injectBrand() {
    if (document.querySelector('.ic3-brand')) return;
    var b = document.createElement('div');
    b.className = 'ic3-brand';
    b.textContent = '⚡ IC3 Spark';
    document.body.appendChild(b);
  }

  function start() {
    injectSparky();
    injectBrand();

    Reveal.initialize({
      width: 1080,
      height: 740,
      margin: 0.055,
      minScale: 0.2,
      maxScale: 1.6,
      hash: true,
      controls: true,
      controlsTutorial: true,
      progress: true,
      center: true,
      slideNumber: 'c/t',
      transition: 'slide',          // smooth horizontal glide
      transitionSpeed: 'default',
      backgroundTransition: 'fade',
      hideInactiveCursor: true
    });

    if (window.IC3Quiz) window.IC3Quiz.init(Reveal);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
