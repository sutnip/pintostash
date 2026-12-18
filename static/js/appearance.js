(function () {
  var root = document.documentElement;
  var KEYS = {
    theme: "pintostash_theme",
    text: "pintostash_text",
    width: "pintostash_width",
    lang: "pintostash_lang"
  };

  function getStored(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    } catch (e) {
      return fallback;
    }
  }

  function setStored(key, val) {
    try {
      localStorage.setItem(key, val);
    } catch (e) {}
  }

  function resolveTheme(mode) {
    if (mode === "dark" || mode === "light") return mode;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function syncCusdisTheme(mode) {
    var resolved = resolveTheme(mode);
    var thread = document.getElementById("cusdis_thread");
    if (thread) {
      thread.setAttribute("data-theme", resolved);
    }
    if (window.CUSDIS && typeof window.CUSDIS.setTheme === "function") {
      window.CUSDIS.setTheme(resolved);
    }
  }

  function bindRadio(name, attr, key, fallback, onChange) {
    var current = getStored(key, fallback);
    root.setAttribute(attr, current);
    var inputs = document.querySelectorAll('input[name="' + name + '"]');
    inputs.forEach(function (input) {
      input.checked = input.value === current;
      input.addEventListener("change", function () {
        if (input.checked) {
          root.setAttribute(attr, input.value);
          setStored(key, input.value);
          if (onChange) onChange(input.value);
        }
      });
    });
    if (onChange) onChange(current);
  }

  bindRadio("pts-theme", "data-theme", KEYS.theme, "light", syncCusdisTheme);
  bindRadio("pts-text", "data-text", KEYS.text, "standard");
  bindRadio("pts-width", "data-width", KEYS.width, "standard");

  // Salvataggio preferenza lingua sui link validi
  function bindLangSaver(scope) {
    scope.querySelectorAll("[data-set-lang]").forEach(function (el) {
      el.addEventListener("click", function () {
        var code = el.getAttribute("data-set-lang");
        if (code) setStored(KEYS.lang, code);
      });
    });
  }
  bindLangSaver(document);

  // Gestione clic su lingua non disponibile (non cambia pagina)
  var banner = document.getElementById("missing-lang-banner");
  var missingCopy = {
    it: {
      text: "Questa pagina non e disponibile in italiano.",
      cta: "Vai alla Home in italiano"
    },
    en: {
      text: "This page is not available in English.",
      cta: "Go to English Home"
    }
  };

  document.querySelectorAll("[data-missing-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (!banner) return;
      var code = btn.getAttribute("data-missing-lang");
      var homeUrl = btn.getAttribute("data-home-url") || "/";
      var msg = missingCopy[code] || missingCopy.en;
      banner.innerHTML =
        '<span>' + msg.text + ' <a href="' + homeUrl + '" data-set-lang="' + code + '">' + msg.cta + '</a></span>' +
        '<button type="button" class="banner-close-btn" aria-label="Close">&times;</button>';
      banner.hidden = false;
      bindLangSaver(banner);
      var closeBtn = banner.querySelector(".banner-close-btn");
      if (closeBtn) {
        closeBtn.addEventListener("click", function () {
          banner.hidden = true;
        });
      }
      banner.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });

  // Pulsante Copia RSS
  document.querySelectorAll(".copy-rss-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var url = btn.getAttribute("data-rss-url");
      var label = btn.querySelector(".copy-rss-label");
      var defaultTxt = btn.getAttribute("data-label-default") || "RSS";
      var copiedTxt = btn.getAttribute("data-label-copied") || "Copied";
      if (!url) return;

      var onSuccess = function () {
        btn.classList.add("is-copied");
        if (label) label.textContent = copiedTxt;
        setTimeout(function () {
          btn.classList.remove("is-copied");
          if (label) label.textContent = defaultTxt;
        }, 1600);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(onSuccess).catch(function () {
          window.prompt("RSS URL:", url);
        });
      } else {
        window.prompt("RSS URL:", url);
      }
    });
  });

  // Drawer mobile
  var leftSidebar = document.getElementById("sidebar-left");
  var rightSidebar = document.getElementById("sidebar-right");
  var leftBtn = document.getElementById("mobile-left-toggle");
  var rightBtn = document.getElementById("mobile-right-toggle");
  var backdrop = document.getElementById("drawer-backdrop");

  function closeDrawers() {
    if (leftSidebar) leftSidebar.classList.remove("is-open");
    if (rightSidebar) rightSidebar.classList.remove("is-open");
    if (leftBtn) leftBtn.setAttribute("aria-expanded", "false");
    if (rightBtn) rightBtn.setAttribute("aria-expanded", "false");
    if (backdrop) backdrop.hidden = true;
  }

  function toggleDrawer(target, trigger) {
    if (!target) return;
    var opening = !target.classList.contains("is-open");
    closeDrawers();
    if (opening) {
      target.classList.add("is-open");
      if (trigger) trigger.setAttribute("aria-expanded", "true");
      if (backdrop) backdrop.hidden = false;
    }
  }

  if (leftBtn) leftBtn.addEventListener("click", function () { toggleDrawer(leftSidebar, leftBtn); });
  if (rightBtn) rightBtn.addEventListener("click", function () { toggleDrawer(rightSidebar, rightBtn); });
  if (backdrop) backdrop.addEventListener("click", closeDrawers);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeDrawers();
  });
})();