/**
 * Portfolio behavior: hero background video, reel embeds, work-grid
 * filtering, and the contact list. Progressive enhancement throughout —
 * all real content already exists in the HTML without JavaScript.
 */
(function () {
  "use strict";

  var cfg = window.SITE_CONFIG || {};
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Footer year ---------------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------- Hero background video ---------------- */
  (function heroVideo() {
    var mount = document.getElementById("hero-media");
    if (!mount || !cfg.hero || !cfg.hero.src) return; // keep static placeholder background

    var video = document.createElement("video");
    video.src = cfg.hero.src;
    if (cfg.hero.poster) video.poster = cfg.hero.poster;
    video.muted = true;
    video.autoplay = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.setAttribute("aria-hidden", "true");
    mount.innerHTML = "";
    mount.appendChild(video);
    mount.classList.remove("hero__media--empty");

    if (reduceMotion) {
      video.autoplay = false;
      video.pause();
    } else {
      video.play().catch(function () { /* autoplay may be blocked; that's fine */ });
    }

    // Pause off-screen / when the tab is hidden to save resources.
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (reduceMotion) return;
          if (entry.isIntersecting && document.visibilityState === "visible") {
            video.play().catch(function () {});
          } else {
            video.pause();
          }
        });
      }, { threshold: 0.1 });
      io.observe(mount);
    }
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") video.pause();
      else if (!reduceMotion) video.play().catch(function () {});
    });

    // Sound toggle
    var soundBtn = document.getElementById("hero-sound");
    if (soundBtn) {
      soundBtn.hidden = false;
      soundBtn.addEventListener("click", function () {
        video.muted = !video.muted;
        soundBtn.textContent = video.muted ? "🔇 sound off" : "🔊 sound on";
      });
    }
  })();

  /* ---------------- Reel embeds (director / editing) ---------------- */
  function toEmbedUrl(url) {
    if (!url) return null;
    var yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]{6,})/);
    if (yt) return "https://www.youtube.com/embed/" + yt[1];
    var vim = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vim) return "https://player.vimeo.com/video/" + vim[1];
    return null;
  }

  function mountReel(containerId, reel) {
    var container = document.getElementById(containerId);
    if (!container || !reel) return;
    var embed = toEmbedUrl(reel.url);
    if (!embed) return; // keep the static HTML placeholder as-is
    container.innerHTML =
      '<iframe src="' + embed +
      '" title="' + (reel.title || "Reel") +
      '" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';
  }

  if (cfg.reels) {
    mountReel("reel-director-media", cfg.reels.director);
    mountReel("reel-editing-media", cfg.reels.editing);
  }

  /* ---------------- Contact links (progressive enhancement) ---------------- */
  (function buildContact() {
    var list = document.getElementById("contact-links");
    if (!list || !cfg.social) return;
    list.innerHTML = cfg.social
      .map(function (s) {
        return '<li><a href="' + s.url + '" target="_blank" rel="noopener">' + s.label + "</a></li>";
      })
      .join("");
  })();

  (function buildEmail() {
    var el = document.getElementById("contact-email");
    if (!el || !cfg.email) return;
    el.href = "mailto:" + cfg.email;
    el.textContent = cfg.email;
  })();

  /* ---------------- Work grid filter ---------------- */
  (function workFilter() {
    var bar = document.getElementById("work-filter");
    if (!bar) return;
    var buttons = Array.prototype.slice.call(bar.querySelectorAll("button"));
    var cards = Array.prototype.slice.call(document.querySelectorAll(".work-card"));

    function apply(role) {
      cards.forEach(function (card) {
        var roles = (card.getAttribute("data-roles") || "").split(" ");
        card.hidden = !(role === "all" || roles.indexOf(role) !== -1);
      });
      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-role") === role));
      });
    }

    bar.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-role]");
      if (!btn) return;
      apply(btn.getAttribute("data-role"));
    });
  })();
})();
