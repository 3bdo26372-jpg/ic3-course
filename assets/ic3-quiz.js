/* =====================================================================
   IC3 Spark — Interactive Quiz Engine
   Works with Reveal.js decks.

   Markup convention (inside .reveal .slides):

   <section class="quiz-q" data-explain="Optional why-text">
     <span class="quiz-qnum">Question 1</span>
     <h2>Question text?</h2>
     <div class="q-options">
       <button class="q-option">Option A</button>
       <button class="q-option" data-correct>Option B (correct)</button>
       <button class="q-option">Option C</button>
     </div>
     <div class="q-feedback"></div>
   </section>

   Final slide:
   <section class="quiz-result"> ... <span data-score></span>/<span data-total></span> ... </section>
   ===================================================================== */
(function () {
  'use strict';

  var PRAISE = ['Awesome! 🎉', 'You got it! 🌟', 'Nailed it! 💪', 'Brilliant! ✨', 'Correct! 🥳', 'Super! 🚀'];
  var LETTERS = ['A', 'B', 'C', 'D', 'E'];

  var IC3Quiz = {
    score: 0,
    total: 0,
    answered: {},     // questionIndex -> true
    badge: null,
    confetti: null,

    init: function (Reveal) {
      var slidesRoot = document.querySelector('.reveal .slides');
      if (!slidesRoot) return;

      // Scope to .slides — Reveal copies slide classes onto generated
      // .slide-background divs, so an unscoped '.quiz-q' would double-count.
      var questions = Array.prototype.slice.call(document.querySelectorAll('.slides .quiz-q'));
      this.total = questions.length;
      if (this.total === 0) return;

      this.buildBadge();
      this.buildConfetti();

      var self = this;
      questions.forEach(function (q, qi) {
        // Decorate options with letter pills + click handlers
        var opts = Array.prototype.slice.call(q.querySelectorAll('.q-option'));
        opts.forEach(function (opt, oi) {
          if (!opt.querySelector('.pick')) {
            var pick = document.createElement('span');
            pick.className = 'pick';
            pick.textContent = LETTERS[oi] || '?';
            opt.insertBefore(pick, opt.firstChild);
          }
          opt.addEventListener('click', function () {
            self.handleAnswer(q, qi, opts, opt);
          });
        });
      });

      // Update badge visibility + result slide as we navigate
      Reveal.on('slidechanged', function (e) { self.onSlide(e.currentSlide); });
      Reveal.on('ready', function (e) { self.onSlide(e.currentSlide); });
    },

    handleAnswer: function (q, qi, opts, chosen) {
      if (this.answered[qi]) return;          // already answered
      this.answered[qi] = true;

      var isCorrect = chosen.hasAttribute('data-correct');
      opts.forEach(function (o) {
        o.classList.add('locked');
        if (o.hasAttribute('data-correct')) {
          o.classList.add('correct');
        } else if (o === chosen) {
          o.classList.add('wrong');
        } else {
          o.classList.add('dim');
        }
      });

      var fb = q.querySelector('.q-feedback');
      if (fb) {
        if (isCorrect) {
          fb.textContent = PRAISE[Math.floor(Math.random() * PRAISE.length)];
          fb.className = 'q-feedback show ok';
        } else {
          var why = q.getAttribute('data-explain');
          fb.textContent = 'Not quite — the green one is correct.' + (why ? ' ' + why : '');
          fb.className = 'q-feedback show no';
        }
      }

      if (isCorrect) this.score++;
      this.updateBadge();
    },

    buildBadge: function () {
      var b = document.createElement('div');
      b.className = 'quiz-score-badge';
      b.innerHTML = '⭐ <span class="qs-now">0</span>';
      document.body.appendChild(b);
      this.badge = b;
    },

    updateBadge: function () {
      if (!this.badge) return;
      var n = this.badge.querySelector('.qs-now');
      if (n) n.textContent = this.score;
    },

    onSlide: function (slide) {
      if (!slide) return;
      var inQuiz = slide.classList.contains('quiz-q') || slide.classList.contains('quiz-result');
      if (this.badge) this.badge.classList.toggle('show', inQuiz);

      if (slide.classList.contains('quiz-result')) {
        this.fillResult(slide);
      } else {
        this.stopConfetti();
      }
    },

    fillResult: function (slide) {
      var s = slide.querySelector('[data-score]');
      var t = slide.querySelector('[data-total]');
      if (s) s.textContent = this.score;
      if (t) t.textContent = this.total;

      var pct = this.total ? this.score / this.total : 0;
      var starsEl = slide.querySelector('.stars');
      if (starsEl) {
        var filled = Math.max(1, Math.round(pct * 5));
        starsEl.textContent = '⭐'.repeat(filled) + '☆'.repeat(5 - filled);
      }
      var msgEl = slide.querySelector('.msg');
      if (msgEl) {
        var msg;
        if (pct === 1)      msg = 'Perfect score! You are a digital superstar! 🌟';
        else if (pct >= .7) msg = 'Great job! You really know your stuff! 🎉';
        else if (pct >= .4) msg = 'Nice work! Review the tricky parts and try again. 💪';
        else                msg = 'Good try! Let\'s look at the lesson again together. 🙂';
        msgEl.textContent = msg;
      }
      if (pct >= .7) this.startConfetti();
    },

    buildConfetti: function () {
      var c = document.createElement('div');
      c.className = 'ic3-confetti';
      document.body.appendChild(c);
      this.confetti = c;
    },

    startConfetti: function () {
      if (!this.confetti) return;
      var colors = ['#2e9e4f', '#2c8ef0', '#ff9f1c', '#ef476f', '#7c5cff', '#ffd23f', '#06b6d4'];
      this.confetti.innerHTML = '';
      for (var i = 0; i < 90; i++) {
        var p = document.createElement('i');
        p.style.left = Math.random() * 100 + 'vw';
        p.style.background = colors[i % colors.length];
        p.style.animationDuration = (2.5 + Math.random() * 2.5) + 's';
        p.style.animationDelay = (Math.random() * 1.2) + 's';
        p.style.transform = 'rotate(' + (Math.random() * 360) + 'deg)';
        this.confetti.appendChild(p);
      }
      this.confetti.classList.add('go');
    },

    stopConfetti: function () {
      if (this.confetti) this.confetti.classList.remove('go');
    }
  };

  window.IC3Quiz = IC3Quiz;
})();
