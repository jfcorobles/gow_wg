/* ==========================================================================
   Gears of War: Firefight — Internationalization Service (SRP + OCP + DIP)
   ========================================================================== */

(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    root.GOW = root.GOW || {};
    root.GOW.i18n = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : window, function () {
  "use strict";

  function createI18n(config) {
    const {
      dictionaries,
      defaultLang = "es",
      storageKey = "gow_wg_lang",
      storage = null,
      search = "",
      navigatorLang = ""
    } = config;

    const supported = Object.keys(dictionaries);

    function resolveInitialLang() {
      if (search) {
        const params = new URLSearchParams(search);
        const fromUrl = params.get("lang");
        if (fromUrl && supported.includes(fromUrl)) return fromUrl;
      }
      if (storage) {
        const saved = storage.get(storageKey);
        if (saved && supported.includes(saved)) return saved;
      }
      const shortNav = String(navigatorLang || "").slice(0, 2).toLowerCase();
      if (shortNav && supported.includes(shortNav)) return shortNav;
      return defaultLang;
    }

    let currentLang = resolveInitialLang();

    function getLang() {
      return currentLang;
    }

    function setLang(nextLang) {
      if (!supported.includes(nextLang) || nextLang === currentLang) {
        return false;
      }
      currentLang = nextLang;
      if (storage) storage.set(storageKey, nextLang);
      return true;
    }

    function t(path) {
      const segments = String(path).split(".");
      let node = dictionaries[currentLang];
      for (const seg of segments) {
        if (node == null) return path;
        node = node[seg];
      }
      return node ?? path;
    }

    return Object.freeze({
      getLang,
      setLang,
      t,
      getSupportedLangs: () => [...supported]
    });
  }

  return Object.freeze({ createI18n });
});
