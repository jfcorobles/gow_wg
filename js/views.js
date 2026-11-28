/* ==========================================================================
   Gears of War: Firefight — View Layer (SRP, Cached DOM, Zero Inline Styles)
   ========================================================================== */

(function (root) {
  "use strict";

  function cacheDom(doc) {
    const byId = (id) => doc.getElementById(id);
    return Object.freeze({
      navLinks: byId("nav-links"),
      mobileMenuBtn: byId("mobile-menu-btn"),
      navSquadPts: byId("nav-squad-pts"),
      langBtns: doc.querySelectorAll(".lang-btn"),
      i18nNodes: doc.querySelectorAll("[data-i18n]"),

      prepGrid: byId("prep-grid"),
      actionsGrid: byId("actions-grid"),
      mechanicsList: byId("mechanics-list"),
      mpTabs: byId("mp-tabs"),
      mpTabBtns: doc.querySelectorAll(".mp-tab"),
      mpPanel: byId("mp-panel"),

      factionFilters: byId("faction-filters"),
      factionFilterBtns: doc.querySelectorAll("#faction-filters .filter-btn"),
      eraFilter: byId("era-filter"),
      unitSearch: byId("unit-search"),
      unitSort: byId("unit-sort"),
      resetFiltersBtn: byId("reset-filters-btn"),
      unitsCountLabel: byId("units-count-label"),
      unitsGrid: byId("units-grid"),

      builderFaction: byId("builder-faction"),
      builderLimit: byId("builder-limit"),
      builderPool: byId("builder-pool"),
      builderRoster: byId("builder-roster"),
      builderTotalPts: byId("builder-total-pts"),
      builderLimitDisplay: byId("builder-limit-display"),
      builderStatus: byId("builder-status"),
      builderProgress: byId("builder-progress"),
      copyRosterBtn: byId("copy-roster-btn"),
      printRosterBtn: byId("print-roster-btn"),
      clearRosterBtn: byId("clear-roster-btn"),

      scenariosGrid: byId("scenarios-grid"),
      scaleCircles: byId("scale-circles"),
      scaleTableBody: byId("scale-table-body"),

      glossaryFilters: byId("glossary-filters"),
      glossaryFilterBtns: doc.querySelectorAll("#glossary-filters .filter-btn"),
      glossarySearch: byId("glossary-search"),
      glossaryGrid: byId("glossary-grid"),

      ruleModal: byId("rule-modal"),
      modalRuleTitle: byId("modal-rule-title"),
      modalRuleEra: byId("modal-rule-era"),
      modalRuleDesc: byId("modal-rule-desc"),
      modalCloseBtn: byId("modal-close-btn"),

      toast: byId("toast"),
      printSheet: byId("print-sheet")
    });
  }

  function createViews({ dom, data, domain, i18n, unitsById }) {
    const { escapeHtml } = domain;
    const factionMap = Object.fromEntries(data.factions.map((f) => [f.id, f.labelKey]));
    let toastTimer = null;
    let lastFocusedEl = null;

    function factionLabel(factionId) {
      const key = factionMap[factionId];
      return key ? i18n.t(key) : factionId;
    }

    function showToast(message) {
      dom.toast.textContent = message;
      dom.toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => dom.toast.classList.remove("show"), 2600);
    }

    function renderStaticChrome() {
      const lang = i18n.getLang();
      document.documentElement.lang = lang;
      document.title = i18n.t("pageTitle");

      dom.i18nNodes.forEach((el) => {
        const val = i18n.t(el.getAttribute("data-i18n"));
        if (typeof val === "string") el.textContent = val;
      });

      dom.unitSearch.placeholder = i18n.t("units.searchPlaceholder");
      dom.glossarySearch.placeholder = i18n.t("glossary.searchPlaceholder");

      // Sync builder faction dropdown options dynamically from data.factions (OCP)
      const currentVal = dom.builderFaction.value;
      dom.builderFaction.innerHTML = data.factions
        .map((f) => `<option value="${escapeHtml(f.id)}">${escapeHtml(i18n.t(f.labelKey))}</option>`)
        .join("");
      if (factionMap[currentVal]) dom.builderFaction.value = currentVal;

      dom.langBtns.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.lang === lang);
      });
    }

    function renderRules(state) {
      const lang = i18n.getLang();

      dom.prepGrid.innerHTML = data.rules.preparation
        .map(
          (item) => `
        <div class="prep-card">
          <div class="prep-label">${escapeHtml(i18n.t("rules.prepLabels." + item.key))}</div>
          <div class="prep-value">${escapeHtml(item[lang])}</div>
        </div>`
        )
        .join("");

      dom.actionsGrid.innerHTML = data.rules.actions
        .map((act) => {
          let tagClass = "action-tag--noshoot";
          let tagText = i18n.t("rules.noShoot");
          if (act.shoots) {
            tagClass = "action-tag--shoot";
            tagText = i18n.t("rules.canShoot");
          } else if (act.melee) {
            tagClass = "action-tag--melee";
            tagText = i18n.t("rules.meleeTag");
          }
          return `
          <div class="action-card">
            <div class="action-top">
              <span class="action-move">${escapeHtml(act.move)}</span>
              <span class="action-tag ${tagClass}">${escapeHtml(tagText)}</span>
            </div>
            <div class="action-name">${escapeHtml(act.name[lang])}</div>
            <p class="action-desc">${escapeHtml(act.desc[lang])}</p>
          </div>`;
        })
        .join("");

      dom.mechanicsList.innerHTML = data.rules.mechanics
        .map(
          (m) => `
        <div class="mechanic-item">
          <h4>${escapeHtml(m.title[lang])}</h4>
          <p>${escapeHtml(m.desc[lang])}</p>
        </div>`
        )
        .join("");

      renderMpPanel(state);
    }

    function renderMpPanel(state) {
      const lang = i18n.getLang();
      const mode = data.rules.multiplayer[state.mpTab];
      dom.mpTabBtns.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.mp === state.mpTab);
      });
      dom.mpPanel.innerHTML = `
        <h4>${escapeHtml(mode.title[lang])}</h4>
        <p>${escapeHtml(mode.desc[lang])}</p>
      `;
    }

    function renderUnits(state) {
      const lang = i18n.getLang();
      const list = domain.filterAndSortUnits(data.units, {
        faction: state.unitFilterFaction,
        era: state.unitFilterEra,
        query: state.unitSearch,
        sort: state.unitSort,
        lang
      });

      dom.unitsCountLabel.textContent = `${i18n.t("units.showing")} ${list.length} ${i18n.t("units.of")} ${data.units.length} ${i18n.t("units.unitWord")}`;

      if (!list.length) {
        dom.unitsGrid.innerHTML = `<div class="roster-empty empty-span">${escapeHtml(i18n.t("units.noResults"))}</div>`;
        return;
      }

      dom.unitsGrid.innerHTML = list
        .map((u) => {
          const eraLabel = u.era === "base" ? i18n.t("units.eraBadgeBase") : i18n.t("units.eraBadgeExp");
          const weaponsRows = u.weapons
            .map((w) => {
              const ruleChips = w.rules.length
                ? w.rules
                    .map(
                      (r) =>
                        `<button type="button" class="rule-chip rule-chip--inline" data-rule="${escapeHtml(r)}">${escapeHtml(r)}</button>`
                    )
                    .join(" ")
                : `<span class="dash-muted">-</span>`;
              return `
              <tr>
                <td class="w-name">${escapeHtml(w.name[lang])}</td>
                <td class="w-mono">${escapeHtml(w.range)}</td>
                <td class="w-mono">A${w.attacks}</td>
                <td><div class="rule-chips">${ruleChips}</div></td>
              </tr>`;
            })
            .join("");

          const specialBlock = u.specialRules.length
            ? `
            <div class="special-rules-block">
              <div class="special-rules-title">${escapeHtml(i18n.t("units.specialRulesLabel"))}</div>
              <div class="rule-chips">
                ${u.specialRules
                  .map(
                    (r) => `<button type="button" class="rule-chip" data-rule="${escapeHtml(r)}">${escapeHtml(r)}</button>`
                  )
                  .join("")}
              </div>
            </div>`
            : "";

          return `
          <article class="datacard datacard--${u.faction}">
            <div class="datacard-media">
              <img src="${escapeHtml(u.image)}" alt="${escapeHtml(u.name[lang])}" loading="lazy" decoding="async" />
            </div>
            <div class="datacard-head">
              <div>
                <div class="datacard-meta-row">
                  <span class="faction-tag faction-tag--${u.faction}">${escapeHtml(factionLabel(u.faction))}</span>
                  <span class="era-tag">${escapeHtml(eraLabel)}</span>
                </div>
                <h3 class="datacard-name">${escapeHtml(u.name[lang])}</h3>
                <div class="datacard-role">${escapeHtml(u.role[lang])}</div>
              </div>
              <div class="points-badge">
                <div class="points-num">${u.points}</div>
                <div class="points-lbl">pts</div>
              </div>
            </div>

            <div class="stats-strip">
              <div class="stat-cell">
                <div class="stat-k">${escapeHtml(i18n.t("units.statQua"))}</div>
                <div class="stat-v">${escapeHtml(u.stats.quality)}</div>
              </div>
              <div class="stat-cell">
                <div class="stat-k">${escapeHtml(i18n.t("units.statDef"))}</div>
                <div class="stat-v">${escapeHtml(u.stats.defense)}</div>
              </div>
              <div class="stat-cell">
                <div class="stat-k">${escapeHtml(i18n.t("units.statTough"))}</div>
                <div class="stat-v">${u.stats.tough}</div>
              </div>
            </div>

            <div class="datacard-body">
              <table class="weapons-table">
                <thead>
                  <tr>
                    <th>${escapeHtml(i18n.t("units.weaponHeader"))}</th>
                    <th>${escapeHtml(i18n.t("units.rangeHeader"))}</th>
                    <th>${escapeHtml(i18n.t("units.attacksHeader"))}</th>
                    <th>${escapeHtml(i18n.t("units.rulesHeader"))}</th>
                  </tr>
                </thead>
                <tbody>${weaponsRows}</tbody>
              </table>
              ${specialBlock}
            </div>

            <div class="datacard-foot">
              <div class="mini-dims"><span>${escapeHtml(i18n.t("units.baseLabel"))}: ${u.mini.base_mm}mm</span><span>${escapeHtml(i18n.t("units.heightLabel"))}: ${escapeHtml(u.mini.height_mm)}mm</span></div>
              <button type="button" class="btn btn--secondary btn--sm" data-add-unit="${u.id}">${escapeHtml(i18n.t("units.addToSquad"))}</button>
            </div>
          </article>`;
        })
        .join("");
    }

    function renderBuilderPool(state) {
      const lang = i18n.getLang();
      const pool = domain.filterAndSortUnits(data.units, {
        faction: state.builderFaction,
        sort: "points-asc",
        lang
      });

      dom.builderPool.innerHTML = pool
        .map(
          (u) => `
        <div class="pool-item">
          <div class="pool-lead">
            <img class="pool-thumb" src="${escapeHtml(u.image)}" alt="${escapeHtml(u.name[lang])}" loading="lazy" decoding="async" />
            <div class="pool-info">
              <div class="pool-name">${escapeHtml(u.name[lang])}</div>
              <div class="pool-sub">${u.points} pts | Q${u.stats.quality} D${u.stats.defense} T${u.stats.tough}</div>
            </div>
          </div>
          <button type="button" class="btn btn--secondary btn--sm" data-pool-add="${u.id}">+</button>
        </div>`
        )
        .join("");
    }

    function renderBuilderRoster(state) {
      const lang = i18n.getLang();
      const summary = domain.calculateRosterSummary(state.roster, unitsById, state.builderLimit);

      dom.builderTotalPts.textContent = summary.totalPoints;
      dom.builderLimitDisplay.textContent = state.builderLimit;
      dom.navSquadPts.textContent = `${summary.totalPoints} pts`;

      dom.builderStatus.textContent = summary.isOverBudget
        ? i18n.t("builder.overBudget")
        : `${i18n.t("builder.withinBudget")} (${summary.totalModels} ${i18n.t("builder.unitsCount")})`;
      dom.builderStatus.className =
        "budget-status " + (summary.isOverBudget ? "budget-status--over" : "budget-status--ok");

      dom.builderProgress.style.transform = `scaleX(${summary.ratio.toFixed(3)})`;
      dom.builderProgress.classList.toggle("progress-fill--over", summary.isOverBudget);

      const isEmpty = state.roster.length === 0;
      dom.copyRosterBtn.disabled = isEmpty;
      dom.printRosterBtn.disabled = isEmpty;
      dom.clearRosterBtn.disabled = isEmpty;

      if (isEmpty) {
        dom.builderRoster.innerHTML = `<div class="roster-empty">${escapeHtml(i18n.t("builder.emptyRoster"))}</div>`;
        return;
      }

      dom.builderRoster.innerHTML = state.roster
        .map((item) => {
          const u = unitsById[item.id];
          if (!u) return "";
          return `
          <div class="roster-row">
            <div class="pool-lead">
              <img class="pool-thumb" src="${escapeHtml(u.image)}" alt="${escapeHtml(u.name[lang])}" loading="lazy" decoding="async" />
              <div class="pool-info">
                <div class="pool-name">${escapeHtml(u.name[lang])}</div>
                <div class="pool-sub"><span class="faction-tag faction-tag--${u.faction} tag-inline">${escapeHtml(factionLabel(u.faction))}</span> ${u.points * item.qty} pts</div>
              </div>
            </div>
            <div class="qty-controls">
              <button type="button" class="qty-btn" data-qty-minus="${u.id}" aria-label="Decrease">-</button>
              <span class="qty-val">${item.qty}</span>
              <button type="button" class="qty-btn" data-qty-plus="${u.id}" aria-label="Increase">+</button>
            </div>
          </div>`;
        })
        .join("");
    }

    function renderPrintSheet(state) {
      const lang = i18n.getLang();
      const summary = domain.calculateRosterSummary(state.roster, unitsById, state.builderLimit);
      const cardsHtml = state.roster
        .map((item) => {
          const u = unitsById[item.id];
          if (!u) return "";
          const weapons = u.weapons
            .map(
              (w) =>
                `<tr><td>${escapeHtml(w.name[lang])}</td><td>${escapeHtml(w.range)}</td><td>A${w.attacks}</td><td>${escapeHtml(w.rules.join(", ") || "-")}</td></tr>`
            )
            .join("");
          return `
          <div class="print-card">
            <h3>${item.qty}x ${escapeHtml(u.name[lang])} (${u.points * item.qty} pts)</h3>
            <div><strong>${escapeHtml(factionLabel(u.faction))}</strong> | Q:${u.stats.quality} D:${u.stats.defense} Tough(${u.stats.tough}) | Base: ${u.mini.base_mm}mm</div>
            <table>
              <thead><tr><th>${escapeHtml(i18n.t("units.weaponHeader"))}</th><th>${escapeHtml(i18n.t("units.rangeHeader"))}</th><th>${escapeHtml(i18n.t("units.attacksHeader"))}</th><th>${escapeHtml(i18n.t("units.rulesHeader"))}</th></tr></thead>
              <tbody>${weapons}</tbody>
            </table>
            ${u.specialRules.length ? `<div class="mt-sm"><strong>${escapeHtml(i18n.t("units.specialRulesLabel"))}:</strong> ${escapeHtml(u.specialRules.join(", "))}</div>` : ""}
          </div>`;
        })
        .join("");

      dom.printSheet.innerHTML = `
        <div class="print-header">
          <h2>GEARS OF WAR: FIREFIGHT (${summary.totalPoints} / ${state.builderLimit} pts)</h2>
        </div>
        <div class="print-grid">${cardsHtml}</div>
      `;
    }

    function renderScenarios() {
      const lang = i18n.getLang();
      dom.scenariosGrid.innerHTML = data.scenarios
        .map((sc) => {
          const eraLabel = sc.era === "base" ? i18n.t("units.eraBadgeBase") : i18n.t("units.eraBadgeExp");
          const forcesHtml = sc.forces
            .map((f, fIdx) => {
              const listItems = f.units
                .map((entry) => {
                  const u = unitsById[entry.id];
                  const uName = u ? u.name[lang] : entry.id;
                  return `<li><span>${entry.qty}x ${escapeHtml(uName)}</span><span class="force-sub">${entry.subtotal} ${escapeHtml(i18n.t("scenarios.totalPts"))}</span></li>`;
                })
                .join("");

              return `
              <div class="force-box force-box--${f.faction}">
                <div class="force-head">
                  <span class="faction-tag faction-tag--${f.faction}">${escapeHtml(factionLabel(f.faction))}</span>
                  <strong class="force-pts">${f.totalPoints} ${escapeHtml(i18n.t("scenarios.totalPts"))}</strong>
                </div>
                <ul class="force-units">${listItems}</ul>
                <button type="button" class="btn btn--ghost btn--sm" data-load-scenario="${sc.id}" data-force-idx="${fIdx}">${escapeHtml(i18n.t("scenarios.loadInBuilder"))}</button>
              </div>`;
            })
            .join("");

          return `
          <article class="scenario-card">
            <div>
              <div class="datacard-meta-row mb-sm">
                <span class="era-tag">${escapeHtml(eraLabel)}</span>
              </div>
              <h3 class="scenario-title">${escapeHtml(sc.name[lang])}</h3>
              <p class="scenario-desc">${escapeHtml(sc.description[lang])}</p>
            </div>
            <div class="scenario-forces">${forcesHtml}</div>
          </article>`;
        })
        .join("");
    }

    function renderScaleGuide() {
      const lang = i18n.getLang();
      dom.scaleCircles.innerHTML = data.scaleGuide
        .map((row) => {
          const px = Math.round(row.base_mm * 1.18);
          return `
          <div class="scale-item">
            <div class="base-disc" style="width:${px}px;height:${px}px">${row.base_mm}mm</div>
            <div class="scale-label">${escapeHtml(row.type[lang])}</div>
            <div class="scale-sub">H: ${row.height_mm}mm</div>
          </div>`;
        })
        .join("");

      dom.scaleTableBody.innerHTML = data.scaleGuide
        .map(
          (row) => `
        <tr>
          <td>
            <strong>${escapeHtml(row.type[lang])}</strong>
            <span class="scale-examples">${escapeHtml(row.examples[lang])}</span>
          </td>
          <td class="w-mono">${row.base_mm} mm (${escapeHtml(row.base_cm)})</td>
          <td class="w-mono">${row.height_mm} mm (${escapeHtml(row.height_cm)})</td>
        </tr>`
        )
        .join("");
    }

    function renderGlossary(state) {
      const lang = i18n.getLang();
      const list = domain.filterGlossary(data.glossary, {
        era: state.glossaryEra,
        query: state.glossarySearch
      });

      if (!list.length) {
        dom.glossaryGrid.innerHTML = `<div class="roster-empty empty-span">${escapeHtml(i18n.t("glossary.noResults"))}</div>`;
        return;
      }

      dom.glossaryGrid.innerHTML = list
        .map((g) => {
          const badge = g.era === "base" ? i18n.t("units.eraBadgeBase") : i18n.t("units.eraBadgeExp");
          return `
          <div class="glossary-card glossary-card--${g.era === "base" ? "base" : "exp"}">
            <div class="glossary-head">
              <span class="glossary-term">${escapeHtml(g.key)}</span>
              <span class="era-tag">${escapeHtml(badge)}</span>
            </div>
            <p class="glossary-desc">${escapeHtml(g[lang])}</p>
          </div>`;
        })
        .join("");
    }

    function openRuleModal(rawRule, triggerEl) {
      const entry = domain.findGlossaryEntry(data.glossary, rawRule);
      if (!entry) return;
      lastFocusedEl = triggerEl || document.activeElement;
      dom.modalRuleTitle.textContent = rawRule;
      dom.modalRuleEra.textContent =
        entry.era === "base" ? i18n.t("modal.ruleBadgeBase") : i18n.t("modal.ruleBadgeExp");
      dom.modalRuleDesc.textContent = entry[i18n.getLang()];
      dom.ruleModal.classList.add("open");
      dom.modalCloseBtn.focus();
    }

    function closeRuleModal() {
      dom.ruleModal.classList.remove("open");
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
        lastFocusedEl = null;
      }
    }

    return Object.freeze({
      factionLabel,
      showToast,
      renderStaticChrome,
      renderRules,
      renderMpPanel,
      renderUnits,
      renderBuilderPool,
      renderBuilderRoster,
      renderPrintSheet,
      renderScenarios,
      renderScaleGuide,
      renderGlossary,
      openRuleModal,
      closeRuleModal
    });
  }

  root.GOW = root.GOW || {};
  root.GOW.views = Object.freeze({ cacheDom, createViews });
})(window);
