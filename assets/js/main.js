(function () {
  'use strict';

  /* 1. Mobiel menu + actieve navigatielink */
  var menuBtn = document.getElementById('dnkMobileMenuBtn');
  var drawer = document.getElementById('dnkMobileDrawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', function () {
      var open = drawer.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
  }

  var path = window.location.pathname.replace(/\/+$/, '') || '/';
  document.querySelectorAll('.dnk-nav-item, .dnk-btn-ghost').forEach(function (link) {
    try {
      var lp = new URL(link.href, window.location.origin).pathname.replace(/\/+$/, '') || '/';
      if (lp !== '/' && (path === lp || path.indexOf(lp + '/') === 0)) {
        link.classList.add('is-active');
      }
    } catch (e) {}
  });

  /* 2. Leesvoortgangslijn op artikelpagina's */
  var progressBar = document.getElementById('dnkReadProgress');
  if (progressBar && document.body.classList.contains('post-template')) {
    var updateProgress = function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
      progressBar.style.width = pct + '%';
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  /* 3. Rijpheidsfase-uitleg toggle op artikelpagina */
  var stageBtn = document.getElementById('dnkStageToggle');
  var stageBanner = document.getElementById('dnkStageBanner');
  if (stageBtn && stageBanner) {
    stageBtn.addEventListener('click', function () {
      var isHidden = stageBanner.hasAttribute('hidden');
      if (isHidden) {
        stageBanner.removeAttribute('hidden');
        stageBtn.setAttribute('aria-expanded', 'true');
      } else {
        stageBanner.setAttribute('hidden', '');
        stageBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* 4. Automatische Frictielab Excerpt-parser (conventie: "Pool A <-> Pool B" op regel 1) */
  function parseTensionExcerpt(raw) {
    if (!raw) return null;
    var lines = raw.trim().split(/\r?\n/);
    var first = lines[0] || '';
    var match = first.match(/^(.+?)\s*(?:<->|↔)\s*(.+)$/);
    if (!match) return null;
    return {
      poleA: match[1].trim(),
      poleB: match[2].trim(),
      rest: lines.slice(1).join(' ').trim()
    };
  }

  /* Parse Frictielab voorpagina- en archiefkaarten */
  document.querySelectorAll('[data-tension-source]').forEach(function (card) {
    var raw = card.getAttribute('data-tension-source');
    var parsed = parseTensionExcerpt(raw);
    var slot = card.querySelector('[data-tension-slot]');
    var deck = card.querySelector('[data-tension-deck]');
    if (!parsed || !slot) return;

    slot.innerHTML =
      '<div class="dnk-tension-split">' +
        '<div class="dnk-tension-half">' +
          '<span class="dnk-tension-kicker">Pool A</span>' +
          '<div class="dnk-tension-short"></div>' +
        '</div>' +
        '<div class="dnk-tension-axis" aria-hidden="true">↔</div>' +
        '<div class="dnk-tension-half">' +
          '<span class="dnk-tension-kicker">Pool B</span>' +
          '<div class="dnk-tension-short"></div>' +
        '</div>' +
      '</div>';
    var shorts = slot.querySelectorAll('.dnk-tension-short');
    if (shorts[0]) shorts[0].textContent = parsed.poleA;
    if (shorts[1]) shorts[1].textContent = parsed.poleB;
    if (deck && parsed.rest) {
      deck.textContent = parsed.rest;
    } else if (deck && !parsed.rest) {
      deck.style.display = 'none';
    }
  });

  /* Parse Frictielab detailpagina: toon auto-spanningsveld als body nog geen eigen .dnk-lab-stage snippet bevat */
  var autoStage = document.getElementById('dnkAutoLabStage');
  if (autoStage) {
    var hasManualStage = document.querySelector('.dnk-prose .dnk-lab-stage');
    var rawPostExcerpt = autoStage.getAttribute('data-tension-source');
    var parsedPost = parseTensionExcerpt(rawPostExcerpt);
    if (!hasManualStage && parsedPost) {
      autoStage.innerHTML =
        '<section class="dnk-lab-stage" aria-label="Spanningsveld">' +
          '<div class="dnk-kicker">Frictielab // Het spanningsveld tussen twee polen</div>' +
          '<div class="dnk-lab-stage-grid">' +
            '<div class="dnk-lab-pole">' +
              '<span class="dnk-tension-kicker">Pool A</span>' +
              '<h3></h3>' +
            '</div>' +
            '<div class="dnk-lab-axis" aria-hidden="true">↔</div>' +
            '<div class="dnk-lab-pole">' +
              '<span class="dnk-tension-kicker">Pool B</span>' +
              '<h3></h3>' +
            '</div>' +
          '</div>' +
        '</section>';
      var poles = autoStage.querySelectorAll('.dnk-lab-pole h3');
      if (poles[0]) poles[0].textContent = parsedPost.poleA;
      if (poles[1]) poles[1].textContent = parsedPost.poleB;
      var postDeck = document.getElementById('dnkPostDeck');
      if (postDeck) {
        if (parsedPost.rest) {
          postDeck.textContent = parsedPost.rest;
        } else {
          postDeck.style.display = 'none';
        }
      }
    }
  }

  /* 5. Per-stuk aangepaste open vraag (als auteur een .dnk-custom-question snippet in het stuk plaatste) */
  var customQ = document.querySelector('.dnk-prose [data-dnk-open-question]');
  var targetQ = document.getElementById('dnkReflectionQuestion');
  if (customQ && targetQ) {
    var txt = (customQ.textContent || '').trim();
    if (txt) {
      targetQ.textContent = '“' + txt.replace(/^[“"]|[”"]$/g, '') + '”';
      customQ.style.display = 'none';
    }
  }

  /* 6. Live filters op rubriekpagina's (Vorm & Rijpheidsfase) */
  var filterRoot = document.getElementById('dnkFilterBar');
  if (filterRoot) {
    var activeMedia = 'alle';
    var activeStage = 'alle';
    var items = Array.prototype.slice.call(document.querySelectorAll('[data-filter-item]'));
    var emptyEl = document.getElementById('dnkFilterEmpty');

    var applyFilters = function () {
      var shown = 0;
      items.forEach(function (el) {
        var media = (el.getAttribute('data-media') || 'lezen').toLowerCase();
        var stage = (el.getAttribute('data-stage') || '').toLowerCase();
        var mediaOk = activeMedia === 'alle' ||
          (activeMedia === 'audio' && (media === 'audio' || media === 'podcast')) ||
          media === activeMedia;
        var stageOk = activeStage === 'alle' || stage === activeStage;
        var visible = mediaOk && stageOk;
        el.style.display = visible ? '' : 'none';
        if (visible) shown += 1;
      });
      if (emptyEl) emptyEl.hidden = shown > 0;
    };

    filterRoot.addEventListener('click', function (e) {
      var mBtn = e.target.closest('[data-filter-media]');
      if (mBtn) {
        activeMedia = mBtn.getAttribute('data-filter-media');
        filterRoot.querySelectorAll('[data-filter-media]').forEach(function (b) {
          b.classList.toggle('is-active', b === mBtn);
        });
        applyFilters();
        return;
      }
      var sBtn = e.target.closest('[data-filter-stage]');
      if (sBtn) {
        activeStage = sBtn.getAttribute('data-filter-stage');
        filterRoot.querySelectorAll('[data-filter-stage]').forEach(function (b) {
          b.classList.toggle('is-active', b === sBtn);
        });
        applyFilters();
      }
    });

    var resetBtn = document.getElementById('dnkFilterReset');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        activeMedia = 'alle';
        activeStage = 'alle';
        filterRoot.querySelectorAll('[data-filter-media], [data-filter-stage]').forEach(function (b) {
          var isAll = b.getAttribute('data-filter-media') === 'alle' || b.getAttribute('data-filter-stage') === 'alle';
          b.classList.toggle('is-active', isAll);
        });
        applyFilters();
      });
    }
  }

  /* 7. Andere stemmen formulier (Formspree/Tally endpoint of automatische e-mail-fallback) */
  var voiceForm = document.getElementById('dnkVoiceForm');
  if (voiceForm) {
    var endpoint = (voiceForm.getAttribute('data-endpoint') || '').trim();
    var fallbackEmail = (voiceForm.getAttribute('data-email') || 'redactie@denieuwekamer.nl').trim();
    var postTitle = voiceForm.getAttribute('data-post-title') || document.title;
    var statusEl = document.getElementById('dnkVoiceStatus');

    voiceForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(voiceForm);
      var author = String(fd.get('naam') || '').trim();
      var role = String(fd.get('rol') || '').trim();
      var message = String(fd.get('perspectief') || '').trim();
      var isCounter = fd.get('tegenstem') === 'ja';
      if (!author || !message) return;

      if (endpoint) {
        var submitBtn = voiceForm.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.disabled = true;

        fetch(endpoint, {
          method: 'POST',
          headers: { 'Accept': 'application/json' },
          body: fd
        })
          .then(function (res) {
            if (!res.ok) throw new Error('Verzenden mislukt');
            voiceForm.reset();
            if (statusEl) {
              statusEl.className = 'dnk-form-status is-visible';
              statusEl.textContent = 'Dank voor je perspectief — je bericht is ontvangen. De redactie leest elke reactie persoonlijk en neemt contact op voordat iets als Andere stem wordt geplaatst.';
            }
          })
          .catch(function () {
            if (statusEl) {
              statusEl.className = 'dnk-form-status is-visible is-error';
              statusEl.textContent = 'Het versturen lukte niet automatisch. Je kunt je bericht ook direct mailen naar ' + fallbackEmail + '.';
            }
          })
          .finally(function () {
            if (submitBtn) submitBtn.disabled = false;
          });
      } else {
        var subject = encodeURIComponent('Andere stem bij: ' + postTitle);
        var bodyLines = [
          'Stuk: ' + postTitle,
          'URL: ' + window.location.href,
          'Naam: ' + author,
          role ? 'Rol / context: ' + role : '',
          'Type: ' + (isCounter ? 'Tegenstem / ander perspectief' : 'Weerklank'),
          '',
          message
        ].filter(Boolean).join('\n');
        window.location.href = 'mailto:' + encodeURIComponent(fallbackEmail) + '?subject=' + subject + '&body=' + encodeURIComponent(bodyLines);
        if (statusEl) {
          statusEl.className = 'dnk-form-status is-visible';
          statusEl.textContent = 'Je e-mailprogramma opent met een vooringevuld bericht naar ' + fallbackEmail + '.';
        }
      }
    });
  }
  /* 7. Dossierfilter (custom-dossier.hbs): Alles / In De Nieuwe Kamer / Elders gepubliceerd */
  (function () {
    var root = document.getElementById('dnkDossierFilter');
    if (!root) return;
    var items = Array.prototype.slice.call(document.querySelectorAll('[data-dossier-item]'));
    var empty = document.getElementById('dnkDossierEmpty');
    root.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-filter-source]');
      if (!btn) return;
      var src = btn.getAttribute('data-filter-source');
      root.querySelectorAll('[data-filter-source]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      var shown = 0;
      items.forEach(function (el) {
        var ok = src === 'alle' || el.getAttribute('data-source') === src;
        el.style.display = ok ? '' : 'none';
        if (ok) shown += 1;
      });
      if (empty) empty.hidden = shown > 0;
    });
  })();

})();
