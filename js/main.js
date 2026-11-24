/* ==========================================================================
   Gears of War: Firefight — Composition Root (DIP + Reactive Pub/Sub)
   ========================================================================== */

(function (root) {
  "use strict";

  const { data, domain, i18n: i18nMod, store: storeMod, views: viewsMod } = root.GOW;
  const ROSTER_STORAGE_KEY = "gow_wg_roster";

  // 1. Dependency Injection Setup
  const storage = storeMod.createStorageAdapter(root.localStorage);
  const unitsById = domain.indexById(data.units);

  const i18n = i18nMod.createI18n({
    dictionaries: data.ui,
    defaultLang: "es",
    storage,
    search: root.location.search,
    navigatorLang: root.navigator.language
  });

  const savedRoster = domain.sanitizeRoster(storage.getJson(ROSTER_STORAGE_KEY, []), unitsById);

  const store = storeMod.createStore({
    mpTab: "twoVsTwo",
    unitFilterFaction: "all",
    unitFilterEra: "all",
    unitSearch: "",
    unitSort: "points-asc",
    glossaryEra: "all",
    glossarySearch: "",
    builderFaction: data.factions[0].id,
    builderLimit: 300,
    roster: savedRoster
  });

  const dom = viewsMod.cacheDom(document);
  const views = viewsMod.createViews({ dom, data, domain, i18n, unitsById });

  // 2. Reactive Subscriptions (granular updates — no unnecessary DOM rebuilds)
  store.subscribe("lang", (state) => {
    views.renderStaticChrome();
    views.renderRules(state);
    views.renderUnits(state);
    views.renderBuilderPool(state);
    views.renderBuilderRoster(state);
    views.renderScenarios();
    views.renderScaleGuide();
    views.renderGlossary(state);
  });

  store.subscribe("mpTab", (state) => views.renderMpPanel(state));
  store.subscribe("units", (state) => views.renderUnits(state));
  store.subscribe("builder:pool", (state) => views.renderBuilderPool(state));
  store.subscribe("builder:roster", (state) => {
    storage.setJson(ROSTER_STORAGE_KEY, state.roster);
    views.renderBuilderRoster(state);
  });
  store.subscribe("glossary", (state) => views.renderGlossary(state));

  // 3. Clipboard helper with secure + fallback path
  function copyTextToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.className = "sr-only";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }

  // 4. Event Wiring (delegated & focused)
  function bindNavigationEvents() {
    dom.langBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (i18n.setLang(btn.dataset.lang)) {
          store.notify("lang");
        }
      });
    });

    dom.mobileMenuBtn.addEventListener("click", () => {
      const open = dom.navLinks.classList.toggle("open");
      dom.mobileMenuBtn.setAttribute("aria-expanded", String(open));
    });

    dom.navLinks.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        dom.navLinks.classList.remove("open");
        dom.mobileMenuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  function bindRulesEvents() {
    dom.mpTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".mp-tab");
      if (!btn) return;
      store.setState({ mpTab: btn.dataset.mp }, "mpTab");
    });
  }

  function bindUnitCatalogEvents() {
    dom.factionFilters.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      dom.factionFilterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      store.setState({ unitFilterFaction: btn.dataset.faction }, "units");
    });

    dom.eraFilter.addEventListener("change", (e) => {
      store.setState({ unitFilterEra: e.target.value }, "units");
    });

    dom.unitSearch.addEventListener("input", (e) => {
      store.setState({ unitSearch: e.target.value }, "units");
    });

    dom.unitSort.addEventListener("change", (e) => {
      store.setState({ unitSort: e.target.value }, "units");
    });

    dom.resetFiltersBtn.addEventListener("click", () => {
      dom.eraFilter.value = "all";
      dom.unitSearch.value = "";
      dom.unitSort.value = "points-asc";
      dom.factionFilterBtns.forEach((b) =>
        b.classList.toggle("active", b.dataset.faction === "all")
      );
      store.setState(
        {
          unitFilterFaction: "all",
          unitFilterEra: "all",
          unitSearch: "",
          unitSort: "points-asc"
        },
        "units"
      );
    });

    dom.unitsGrid.addEventListener("click", (e) => {
      const ruleChip = e.target.closest("[data-rule]");
      if (ruleChip) {
        views.openRuleModal(ruleChip.dataset.rule, ruleChip);
        return;
      }
      const addBtn = e.target.closest("[data-add-unit]");
      if (addBtn) {
        handleAddUnit(addBtn.dataset.addUnit);
      }
    });
  }

  function handleAddUnit(unitId) {
    const unit = unitsById[unitId];
    if (!unit) return;
    const nextRoster = domain.addUnit(store.getState().roster, unitId, unitsById);
    store.setState({ roster: nextRoster }, "builder:roster");
    views.showToast(`+1 ${unit.name[i18n.getLang()]} (${unit.points} pts)`);
  }

  function bindBuilderEvents() {
    dom.builderFaction.addEventListener("change", (e) => {
      store.setState({ builderFaction: e.target.value }, "builder:pool");
    });

    dom.builderLimit.addEventListener("change", (e) => {
      store.setState({ builderLimit: Number(e.target.value) || 300 }, "builder:roster");
    });

    dom.builderPool.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-pool-add]");
      if (btn) handleAddUnit(btn.dataset.poolAdd);
    });

    dom.builderRoster.addEventListener("click", (e) => {
      const minus = e.target.closest("[data-qty-minus]");
      if (minus) {
        const next = domain.updateUnitQuantity(store.getState().roster, minus.dataset.qtyMinus, -1);
        store.setState({ roster: next }, "builder:roster");
        return;
      }
      const plus = e.target.closest("[data-qty-plus]");
      if (plus) {
        const next = domain.updateUnitQuantity(store.getState().roster, plus.dataset.qtyPlus, 1);
        store.setState({ roster: next }, "builder:roster");
      }
    });

    dom.copyRosterBtn.addEventListener("click", () => {
      const state = store.getState();
      if (!state.roster.length) return;
      const text = domain.formatRosterText(
        state.roster,
        unitsById,
        state.builderLimit,
        i18n.getLang(),
        views.factionLabel
      );
      copyTextToClipboard(text).then(() => views.showToast(i18n.t("builder.copiedBtn")));
    });

    dom.printRosterBtn.addEventListener("click", () => {
      const state = store.getState();
      if (!state.roster.length) return;
      views.renderPrintSheet(state);
      root.print();
    });

    dom.clearRosterBtn.addEventListener("click", () => {
      store.setState({ roster: [] }, "builder:roster");
    });
  }

  function bindScenarioAndGlossaryEvents() {
    dom.scenariosGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-load-scenario]");
      if (!btn) return;
      const sc = data.scenarios.find((s) => s.id === btn.dataset.loadScenario);
      if (!sc) return;
      const force = sc.forces[Number(btn.dataset.forceIdx)];
      if (!force) return;

      const limitOptions = [...dom.builderLimit.options].map((o) => Number(o.value));
      const targetLimit = limitOptions.includes(sc.pointsLimit) ? sc.pointsLimit : 500;
      dom.builderFaction.value = force.faction;
      dom.builderLimit.value = String(targetLimit);

      store.setState(
        {
          builderFaction: force.faction,
          builderLimit: targetLimit,
          roster: force.units.map((u) => ({ id: u.id, qty: u.qty }))
        },
        ["builder:pool", "builder:roster"]
      );

      views.showToast(i18n.t("scenarios.loadedToast"));
      document.getElementById("builder").scrollIntoView({ behavior: "smooth" });
    });

    dom.glossaryFilters.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      dom.glossaryFilterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      store.setState({ glossaryEra: btn.dataset.gera }, "glossary");
    });

    dom.glossarySearch.addEventListener("input", (e) => {
      store.setState({ glossarySearch: e.target.value }, "glossary");
    });

    dom.modalCloseBtn.addEventListener("click", views.closeRuleModal);
    dom.ruleModal.addEventListener("click", (e) => {
      if (e.target === dom.ruleModal) views.closeRuleModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && dom.ruleModal.classList.contains("open")) {
        views.closeRuleModal();
      }
    });
  }

  // 5. Boot
  bindNavigationEvents();
  bindRulesEvents();
  bindUnitCatalogEvents();
  bindBuilderEvents();
  bindScenarioAndGlossaryEvents();
  store.notify("lang");
})(window);
