/* ==========================================================================
   Gears of War: Firefight — Reactive Store (Observer/Pub-Sub) & Storage Adapter
   Patterns: Observer, Adapter (Dependency Inversion for persistence)
   ========================================================================== */

(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    root.GOW = root.GOW || {};
    root.GOW.store = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : window, function () {
  "use strict";

  function createStorageAdapter(nativeStorage) {
    return Object.freeze({
      get(key) {
        if (!nativeStorage) return null;
        try {
          return nativeStorage.getItem(key);
        } catch (_) {
          return null;
        }
      },
      set(key, value) {
        if (!nativeStorage) return false;
        try {
          nativeStorage.setItem(key, value);
          return true;
        } catch (_) {
          return false;
        }
      },
      getJson(key, fallback) {
        const raw = this.get(key);
        if (!raw) return fallback;
        try {
          return JSON.parse(raw);
        } catch (_) {
          return fallback;
        }
      },
      setJson(key, value) {
        try {
          return this.set(key, JSON.stringify(value));
        } catch (_) {
          return false;
        }
      }
    });
  }

  function createStore(initialState) {
    let state = { ...initialState };
    const listeners = new Map();

    function getState() {
      return state;
    }

    function subscribe(topic, fn) {
      if (!listeners.has(topic)) listeners.set(topic, new Set());
      listeners.get(topic).add(fn);
      return () => listeners.get(topic)?.delete(fn);
    }

    function notify(topics) {
      const list = Array.isArray(topics) ? topics : [topics];
      const invoked = new Set();
      for (const topic of list) {
        const set = listeners.get(topic);
        if (!set) continue;
        for (const fn of set) {
          if (invoked.has(fn)) continue;
          invoked.add(fn);
          fn(state);
        }
      }
    }

    function setState(patch, topics) {
      state = { ...state, ...patch };
      if (topics) notify(topics);
    }

    return Object.freeze({
      getState,
      setState,
      subscribe,
      notify
    });
  }

  return Object.freeze({
    createStorageAdapter,
    createStore
  });
});
