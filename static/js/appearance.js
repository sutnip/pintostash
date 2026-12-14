(function () {
  var root = document.documentElement;
  var STORAGE_KEYS = {
    theme: "pintostash_theme",
    font: "pintostash_font",
    width: "pintostash_width",
    panel: "pintostash_panel",
    lang: "pintostash_lang"
  };

  function getStored(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    } catch (e) {
      return fallback;
    }
  }

  function setStored(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {}
  }

  function bindRadioGroup(inputName, attrName, storageKey, fallback) {
    var current = getStored(storageKey, fallback);
    root.setAttribute(attrName, current);
    var inputs = document.querySelectorAll('input[name="' + inputName + '"]');
    inputs.forEach(function (input) {
      input.checked = input.value === current;
      input.addEventListener("change", function () {
        if (input.checked) {
          root.setAttribute(attrName, input.value);
          setStored(storageKey, input.value);
        }
      });
    });
  }

  bindRadioGroup("pts-theme", "data-theme", STORAGE_KEYS.theme, "light");
  bindRadioGroup("pts-font", "data-font", STORAGE_KEYS.font, "mono");
  bindRadioGroup("pts-width", "data-width", STORAGE_KEYS.width, "narrow");

  // Collasso pannello su desktop
  var desktopToggle = document.getElementById("desktop-panel-toggle");
  if (desktopToggle) {
    desktopToggle.addEventListener("click", function () {
      var isCollapsed = root.getAttribute("data-panel") === "collapsed";
      var next = isCollapsed ? "open" : "collapsed";
      root.setAttribute("data-panel", next);
      setStored(STORAGE_KEYS.panel, next);
    });
  }

  // Popover pannello su mobile / schermi medi
  var mobileToggle = document.getElementById("mobile-appearance-toggle");
  var panel = document.getElementById("appearance-panel");
  if (mobileToggle && panel) {
    mobileToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = panel.classList.toggle("is-mobile-open");
      mobileToggle.setAttribute("aria-expanded", String(open));
    });

    document.addEventListener("click", function (e) {
      if (panel.classList.contains("is-mobile-open") && !panel.contains(e.target) && e.target !== mobileToggle) {
        panel.classList.remove("is-mobile-open");
        mobileToggle.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && panel.classList.contains("is-mobile-open")) {
        panel.classList.remove("is-mobile-open");
        mobileToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Salvataggio preferenza lingua al clic sulle bandiere o sui link di traduzione
  var langLinks = document.querySelectorAll("[data-set-lang]");
  langLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      var code = link.getAttribute("data-set-lang");
      if (code) {
        setStored(STORAGE_KEYS.lang, code);
      }
    });
  });
})();