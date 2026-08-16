/**
 * Portfolio behavior: boot animation, theme toggle, reel embeds,
 * credits filtering, contact list, and the interactive command console.
 * Everything here is progressive enhancement — all real content already
 * exists in the HTML without JavaScript.
 */
(function () {
  "use strict";

  var cfg = window.SITE_CONFIG || {};
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var userSlug = (cfg.name || "guest").split(" ")[0].toLowerCase();

  /* ---------------- Theme toggle ---------------- */
  var THEMES = ["phosphor", "amber", "mono"];
  var themeBtn = document.getElementById("theme-toggle");
  var root = document.documentElement;

  function applyTheme(name) {
    if (name === "phosphor") {
      root.removeAttribute("data-theme");
    } else {
      root.setAttribute("data-theme", name);
    }
    if (themeBtn) themeBtn.textContent = "theme:" + name;
    try { localStorage.setItem("mc-theme", name); } catch (e) { /* storage unavailable */ }
  }

  (function initTheme() {
    var saved = "phosphor";
    try { saved = localStorage.getItem("mc-theme") || "phosphor"; } catch (e) { /* noop */ }
    if (THEMES.indexOf(saved) === -1) saved = "phosphor";
    applyTheme(saved);
  })();

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var current = root.getAttribute("data-theme") || "phosphor";
      var next = THEMES[(THEMES.indexOf(current) + 1) % THEMES.length];
      applyTheme(next);
    });
  }

  /* ---------------- Boot sequence ---------------- */
  (function boot() {
    var el = document.getElementById("boot-output");
    var skipBtn = document.getElementById("boot-skip");
    if (!el) return;

    var lines = [
      userSlug + "@portfolio ~ % whoami",
      (cfg.name || "Guest") + " — Director / Producer / Writer",
      userSlug + "@portfolio ~ % cat status.txt",
      "Based in " + (cfg.location || "—") + " · available for freelance work",
      userSlug + "@portfolio ~ % ./launch.sh",
      "Loading portfolio… done."
    ];

    var alreadyBooted = false;
    try { alreadyBooted = sessionStorage.getItem("mc-booted") === "1"; } catch (e) { /* noop */ }

    function finish() {
      el.textContent = lines.join("\n");
      var cursor = document.createElement("span");
      cursor.className = "cursor";
      cursor.setAttribute("aria-hidden", "true");
      el.appendChild(document.createTextNode(" "));
      el.appendChild(cursor);
      if (skipBtn) skipBtn.hidden = true;
      try { sessionStorage.setItem("mc-booted", "1"); } catch (e) { /* noop */ }
    }

    if (reduceMotion || alreadyBooted) {
      finish();
      return;
    }

    var full = lines.join("\n");
    var i = 0;
    var timer = null;

    function tick() {
      i += 1;
      el.textContent = full.slice(0, i);
      if (i >= full.length) {
        clearInterval(timer);
        finish();
      }
    }

    timer = setInterval(tick, 14);

    if (skipBtn) {
      skipBtn.addEventListener("click", function () {
        clearInterval(timer);
        finish();
      });
    }
  })();

  /* ---------------- Reel embeds ---------------- */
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
      '<iframe class="reel-card__frame" src="' + embed +
      '" title="' + (reel.title || "Reel") +
      '" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';
  }

  if (cfg.reels) {
    mountReel("reel-director-frame", cfg.reels.director);
    mountReel("reel-editing-frame", cfg.reels.editing);
  }

  /* ---------------- Contact list (progressive enhancement) ---------------- */
  (function buildContact() {
    var list = document.getElementById("contact-list");
    if (!list || !cfg.email) return;
    var items = [];
    items.push(
      '<li><a class="cmd" href="mailto:' + cfg.email + '">mail ' + cfg.email + "</a></li>"
    );
    (cfg.social || []).forEach(function (s) {
      items.push(
        '<li><a class="cmd" href="' + s.url + '" target="_blank" rel="noopener">open ' +
          s.label.toLowerCase() + "</a></li>"
      );
    });
    list.innerHTML = items.join("");
  })();

  /* ---------------- Credits filter ---------------- */
  (function creditsFilter() {
    var bar = document.getElementById("credits-filter");
    if (!bar) return;
    var buttons = Array.prototype.slice.call(bar.querySelectorAll("button"));
    var rows = Array.prototype.slice.call(document.querySelectorAll(".credits-table tbody tr"));
    var groups = Array.prototype.slice.call(document.querySelectorAll(".credits-group"));

    function apply(role) {
      rows.forEach(function (row) {
        var roles = (row.getAttribute("data-roles") || "").split(" ");
        var show = role === "all" || roles.indexOf(role) !== -1;
        row.hidden = !show;
      });
      groups.forEach(function (group) {
        var visibleRows = group.querySelectorAll("tbody tr:not([hidden])");
        group.hidden = visibleRows.length === 0;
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

  /* ---------------- Interactive command console ---------------- */
  (function console_() {
    var toggle = document.getElementById("console-toggle");
    var panel = document.getElementById("console-panel");
    var log = document.getElementById("console-log");
    var form = document.getElementById("console-form");
    var input = document.getElementById("console-input");
    if (!toggle || !panel || !form || !input || !log) return;

    var history = [];
    var historyIndex = -1;

    function open() {
      panel.hidden = false;
      toggle.setAttribute("aria-expanded", "true");
      input.focus();
    }
    function close() {
      panel.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", function () {
      panel.hidden ? open() : close();
    });

    function print(text, cls) {
      var p = document.createElement("p");
      p.className = cls || "out-resp";
      p.textContent = text;
      log.appendChild(p);
      log.scrollTop = log.scrollHeight;
    }

    function printCmd(text) {
      var p = document.createElement("p");
      p.className = "out-cmd";
      p.textContent = text;
      log.appendChild(p);
      log.scrollTop = log.scrollHeight;
    }

    function scrollToSection(id) {
      var target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    }

    var SECTIONS = { about: "about", whoami: "about", reel: "reel", credits: "credits", essays: "essays", contact: "contact" };

    var COMMANDS = {
      help: function () {
        print("available commands:");
        print("  help                 show this list");
        print("  whoami               about " + (cfg.name || "me"));
        print("  ls                   list sections");
        print("  cd <section>         jump to a section (reel, credits, essays, contact)");
        print("  cat resume           quick summary");
        print("  contact              show contact info");
        print("  theme <name>         phosphor | amber | mono");
        print("  clear                clear this console");
        print("  exit                 close this console");
      },
      whoami: function () {
        print((cfg.name || "Guest") + " — Director / Producer / Writer");
        if (cfg.location) print(cfg.location);
      },
      ls: function () {
        print("about/  reel/  credits/  essays/  contact/");
      },
      cd: function (arg) {
        var key = (arg || "").replace(/\/$/, "");
        if (SECTIONS[key]) {
          scrollToSection(SECTIONS[key]);
          print("moved to ./" + key);
        } else {
          print("cd: no such section: " + (arg || "(none)"), "out-err");
        }
      },
      cat: function (arg) {
        if (arg === "resume" || arg === "resume.txt") {
          print((cfg.name || "Guest") + " — director, producer, writer.");
          print("See ./credits for full filmography, ./reel for reels.");
        } else {
          print("cat: " + (arg || "(no file)") + ": No such file or directory", "out-err");
        }
      },
      contact: function () {
        if (cfg.email) print("mail: " + cfg.email);
        (cfg.social || []).forEach(function (s) { print(s.label + ": " + s.url); });
      },
      theme: function (arg) {
        if (THEMES.indexOf(arg) === -1) {
          print("theme: choices are " + THEMES.join(", "), "out-err");
          return;
        }
        applyTheme(arg);
        print("theme set to " + arg, "out-accent");
      },
      clear: function () {
        log.innerHTML = "";
      },
      date: function () {
        print(new Date().toString());
      },
      exit: function () {
        close();
      },
      sudo: function (arg) {
        if ((arg || "").indexOf("make coffee") !== -1) {
          print("brewing…", "out-accent");
          print("Error: coffee.exe not found on this machine. Try catering.", "out-err");
        } else {
          print("sudo: this incident will not be reported.", "out-err");
        }
      }
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var raw = input.value;
      if (!raw.trim()) return;
      history.push(raw);
      historyIndex = history.length;
      printCmd(raw);

      var parts = raw.trim().split(/\s+/);
      var cmd = parts[0].toLowerCase();
      var arg = parts.slice(1).join(" ");

      if (COMMANDS[cmd]) {
        COMMANDS[cmd](arg);
      } else {
        print(cmd + ": command not found. type \"help\" for a list.", "out-err");
      }
      input.value = "";
    });

    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowUp") {
        if (historyIndex > 0) {
          historyIndex -= 1;
          input.value = history[historyIndex];
          requestAnimationFrame(function(){ input.setSelectionRange(input.value.length, input.value.length); });
        }
        e.preventDefault();
      } else if (e.key === "ArrowDown") {
        if (historyIndex < history.length - 1) {
          historyIndex += 1;
          input.value = history[historyIndex];
        } else {
          historyIndex = history.length;
          input.value = "";
        }
        e.preventDefault();
      } else if (e.key === "Escape") {
        close();
        toggle.focus();
      }
    });

    print('type "help" to see available commands.');
  })();
})();
