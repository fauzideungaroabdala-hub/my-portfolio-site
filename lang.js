/* ------------------------------------------------------------------
   Language switch: English (default, in the markup) / Italian (data-i18n)
   Two flags are always visible; the one in use is pressed and highlighted.

   Start language: an explicit choice from an earlier visit wins; otherwise
   the first language the browser asks for that the site speaks (Italian or
   English), falling back to English.
   ------------------------------------------------------------------ */

(function () {
  var root = document.documentElement;
  var KEY = "lang";
  var STORE = null;

  try {
    STORE = localStorage.getItem(KEY);
  } catch (e) {
    STORE = null;
  }

  function chosen() {
    return STORE === "it" || STORE === "en" ? STORE : null;
  }

  function browserLanguage() {
    var list =
      navigator.languages && navigator.languages.length
        ? navigator.languages
        : [navigator.language || ""];

    for (var i = 0; i < list.length; i++) {
      var tag = String(list[i] || "");
      if (/^it\b/i.test(tag)) return "it";
      if (/^en\b/i.test(tag)) return "en";
    }

    return "en";
  }

  var lang = chosen() || browserLanguage();
  var buttons = document.querySelectorAll("[data-set-lang]");

  // Remember the English originals before anything is swapped
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    el.setAttribute("data-en", el.innerHTML);
  });

  document.querySelectorAll("[data-i18n-content]").forEach(function (el) {
    el.setAttribute("data-en-content", el.getAttribute("content") || "");
  });

  document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
    el.setAttribute("data-en-aria", el.getAttribute("aria-label") || "");
  });

  function apply(next, persist) {
    lang = next;
    root.lang = next;
    root.setAttribute("data-lang", next);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = next === "it" ? el.getAttribute("data-i18n") : el.getAttribute("data-en");
      if (value !== null) el.innerHTML = value;
    });

    document.querySelectorAll("[data-i18n-content]").forEach(function (el) {
      var value = next === "it" ? el.getAttribute("data-i18n-content") : el.getAttribute("data-en-content");
      if (value !== null) el.setAttribute("content", value);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var value = next === "it" ? el.getAttribute("data-i18n-aria") : el.getAttribute("data-en-aria");
      if (value !== null) el.setAttribute("aria-label", value);
    });

    buttons.forEach(function (btn) {
      var active = btn.getAttribute("data-set-lang") === next;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.classList.toggle("is-active", active);
    });

    if (persist) {
      try {
        localStorage.setItem(KEY, next);
      } catch (e) {
        /* storage can be blocked; the switch still works for this page */
      }
    }
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = btn.getAttribute("data-set-lang");
      if (next && next !== lang) apply(next, true);
    });
  });

  apply(lang, false);
})();
