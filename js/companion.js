/* ==========================================================================
   Gears of War: Firefight — Battle Companion Application (gow_wg/companion)
   Reads saved squad from localStorage, tracks wounds/status, resolves combat
   ========================================================================== */

(function (root) {
  "use strict";

  const { data, domain, i18n: i18nMod, store: storeMod, combat } = root.GOW;
  const ROSTER_STORAGE_KEY = "gow_wg_roster";
  const MATCH_STORAGE_KEY = "gow_wg_match_state";

  const COMP_UI = {
    es: {
      pageTitle: "Gears of War: Firefight, Asistente de Combate",
      brandSub: "Asistente de Combate",
      navHome: "Inicio",
      navBuilder: "Editar Escuadrón",
      navTeam: "Tu Escuadrón",
      navCombat: "Combate",
      navLog: "Registro",
      roundLabel: "Ronda",
      title: "Asistente de Combate",
      subtitle: "Resuelve tiradas, reglas especiales, heridas y moral de tu escuadrón sin dados físicos.",
      nextRound: "Siguiente Ronda",
      resetMatch: "Reiniciar Partida",
      teamHeading: "Tu Escuadrón en Mesa",
      addBtn: "+ Añadir",
      presetCog: "Cargar Escaramuza CGO (300 pts)",
      presetLocust: "Cargar Escaramuza Locust (300 pts)",
      emptyTeam: "No tienes unidades cargadas. Arma tu equipo en el Constructor o usa un botón rápido arriba.",
      resolverHeading: "Calculadora y Motor de Combate",
      attacker: "Atacante",
      weapon: "Arma",
      defender: "Objetivo (Defensor)",
      action: "Acción del Atacante",
      hold: "Mantener posición (Hold)",
      advance: "Avanzar (Advance)",
      charge: "Cargar (Charge)",
      cover: "Defensor en cobertura (+1 Def)",
      over12: "Distancia mayor a 12\"",
      frontal: "Ataque frontal",
      models: "Miniaturas objetivo (Blast)",
      prevAtk: "Ataques",
      prevHit: "Impacta con",
      prevDef: "Defensa rival",
      prevAvg: "Daño promedio",
      rollBtn: "Tirar Combate (Sin Dados)",
      applyWounds: "Aplicar Heridas",
      logHeading: "Registro de Batalla",
      clearLog: "Limpiar",
      emptyLog: "Aún no hay tiradas en esta partida.",
      footBack: "Volver a Gears of War: Firefight",
      footNote: "Cálculo automático de reglas v3.6.0",
      wounds: "Heridas",
      eliminated: "Eliminada",
      activated: "Activada",
      shaken: "Aturdida",
      moraleBtn: "Moral",
      attackWith: "Atacar",
      setTarget: "Objetivo",
      removeUnit: "Quitar",
      moveFmt: (m) => `Avz ${m.advance}" / Correr ${m.rush}"`,
      attackRolls: "Dados de ataque",
      impactAuto: "Impactos automáticos (Impact)",
      saveRolls: "Salvaciones rivales",
      rendingSaves: "Salvaciones vs Rending AP(4)",
      regenRolls: "Regeneración (5+)",
      finalWounds: "Heridas finales causadas",
      zeroWounds: "Sin daño: el objetivo resistió el ataque.",
      limitedAlert: "Arma Limitada: recuerda que solo puede usarse 1 vez por partida.",
      selfDestructAlert: "Autodestrucción: esta unidad explota al cargar y se retira de la mesa.",
      mutateAlert: "Mutación Lambent: si el objetivo muere, tira 1 dado (4+ explota con AP(2) a 3\").",
      moralePass: "Moral superada",
      moraleFail: "Moral fallida (Queda Aturdida)",
      roundToast: (r) => `Inicio de Ronda ${r} / 4 (activaciones reiniciadas)`,
      matchEndToast: "Ronda 4 finalizada: revisa el control de objetivos a 3\"."
    },
    en: {
      pageTitle: "Gears of War: Firefight, Battle Companion",
      brandSub: "Battle Companion",
      navHome: "Home",
      navBuilder: "Edit Squad",
      navTeam: "Your Squad",
      navCombat: "Combat",
      navLog: "Battle Log",
      roundLabel: "Round",
      title: "Battle Companion",
      subtitle: "Resolve dice rolls, special rules, wounds, and morale automatically for your squad.",
      nextRound: "Next Round",
      resetMatch: "Reset Match",
      teamHeading: "Your Active Squad",
      addBtn: "+ Add",
      presetCog: "Load COG Skirmish (300 pts)",
      presetLocust: "Load Locust Skirmish (300 pts)",
      emptyTeam: "No units loaded yet. Build your team in the Squad Builder or pick a quick preset above.",
      resolverHeading: "Combat Math & Auto-Roller",
      attacker: "Attacker",
      weapon: "Weapon",
      defender: "Target (Defender)",
      action: "Attacker Action",
      hold: "Hold Position",
      advance: "Advance",
      charge: "Charge",
      cover: "Defender in Cover (+1 Def)",
      over12: "Distance over 12\"",
      frontal: "Frontal Attack",
      models: "Target Squad Size (Blast)",
      prevAtk: "Attacks",
      prevHit: "Hits on",
      prevDef: "Target Def",
      prevAvg: "Avg Wounds",
      rollBtn: "Resolve Combat (Digital Dice)",
      applyWounds: "Apply Wounds to Target",
      logHeading: "Battle Log",
      clearLog: "Clear",
      emptyLog: "No combat rolls recorded yet.",
      footBack: "Back to Gears of War: Firefight",
      footNote: "Automated v3.6.0 rules engine",
      wounds: "Wounds",
      eliminated: "Eliminated",
      activated: "Activated",
      shaken: "Shaken",
      moraleBtn: "Morale",
      attackWith: "Attack",
      setTarget: "Target",
      removeUnit: "Remove",
      moveFmt: (m) => `Adv ${m.advance}" / Rush ${m.rush}"`,
      attackRolls: "Attack dice",
      impactAuto: "Auto hits (Impact)",
      saveRolls: "Defense saves",
      rendingSaves: "Saves vs Rending AP(4)",
      regenRolls: "Regeneration (5+)",
      finalWounds: "Final wounds dealt",
      zeroWounds: "No damage: target survived the attack.",
      limitedAlert: "Limited weapon: remember it can only be fired once per game.",
      selfDestructAlert: "Self-Destruct: this model detonates on charge and is removed from play.",
      mutateAlert: "Lambent Mutate: if target dies, roll 1 die (4+ explodes with AP(2) within 3\").",
      moralePass: "Morale passed",
      moraleFail: "Morale failed (Unit is Shaken)",
      roundToast: (r) => `Round ${r} / 4 started (activations reset)`,
      matchEndToast: "Round 4 complete: check objective control within 3\"."
    }
  };

  const storage = storeMod.createStorageAdapter(root.localStorage);
  const unitsById = domain.indexById(data.units);
  const { escapeHtml } = domain;

  const i18n = i18nMod.createI18n({
    dictionaries: COMP_UI,
    defaultLang: "es",
    storage,
    search: root.location.search,
    navigatorLang: root.navigator.language
  });

  function expandRosterToInstances(roster) {
    const instances = [];
    let seq = 1;
    for (const entry of roster) {
      const u = unitsById[entry.id];
      if (!u) continue;
      for (let i = 0; i < entry.qty; i++) {
        instances.push({
          uid: `m_${seq++}_${entry.id}`,
          unitId: entry.id,
          wounds: u.stats.tough,
          maxWounds: u.stats.tough,
          activated: false,
          shaken: false
        });
      }
    }
    return instances;
  }

  function loadInitialTeam() {
    const savedMatch = storage.getJson(MATCH_STORAGE_KEY, null);
    if (savedMatch && Array.isArray(savedMatch.team) && savedMatch.team.length) {
      const valid = savedMatch.team.filter((m) => m && unitsById[m.unitId]);
      if (valid.length) return { round: savedMatch.round || 1, team: valid, log: savedMatch.log || [] };
    }
    const savedRoster = domain.sanitizeRoster(storage.getJson(ROSTER_STORAGE_KEY, []), unitsById);
    return {
      round: 1,
      team: expandRosterToInstances(savedRoster),
      log: []
    };
  }

  const initial = loadInitialTeam();

  const store = storeMod.createStore({
    round: initial.round,
    team: initial.team,
    log: initial.log,
    attackerUnitId: initial.team[0]?.unitId || "cgo_marcus_fenix",
    weaponIndex: 0,
    defenderUnitId: "locust_drone",
    targetInstanceUid: null,
    action: "advance",
    inCover: false,
    over12: false,
    frontal: true,
    targetModels: 1,
    lastResult: null
  });

  const byId = (id) => document.getElementById(id);
  const dom = {
    langBtns: document.querySelectorAll(".lang-btn"),
    navLinks: byId("nav-links"),
    mobileMenuBtn: byId("mobile-menu-btn"),
    roundPill: byId("comp-round-pill"),
    nextRoundBtn: byId("next-round-btn"),
    resetMatchBtn: byId("reset-match-btn"),
    teamSummaryBadge: byId("team-summary-badge"),
    quickAddSelect: byId("quick-add-unit"),
    quickAddBtn: byId("quick-add-btn"),
    presetCogBtn: byId("preset-cog-btn"),
    presetLocustBtn: byId("preset-locust-btn"),
    battleTeamList: byId("battle-team-list"),
    attackerSelect: byId("attacker-select"),
    weaponSelect: byId("weapon-select"),
    defenderSelect: byId("defender-select"),
    actionSelect: byId("action-select"),
    modCover: byId("mod-cover"),
    modOver12: byId("mod-over12"),
    modFrontal: byId("mod-frontal"),
    modModels: byId("mod-models"),
    prevAttacks: byId("prev-attacks"),
    prevHit: byId("prev-hit"),
    prevDef: byId("prev-def"),
    prevAvg: byId("prev-avg"),
    activeRulesBar: byId("active-rules-bar"),
    rollCombatBtn: byId("roll-combat-btn"),
    applyWoundsBtn: byId("apply-wounds-btn"),
    combatResultBox: byId("combat-result-box"),
    combatLogList: byId("combat-log-list"),
    clearLogBtn: byId("clear-log-btn"),
    toast: byId("toast")
  };

  let toastTimer = null;
  function showToast(msg) {
    dom.toast.textContent = msg;
    dom.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => dom.toast.classList.remove("show"), 2800);
  }

  function persistMatch(state) {
    storage.setJson(MATCH_STORAGE_KEY, {
      round: state.round,
      team: state.team,
      log: state.log.slice(0, 30)
    });
  }

  function renderChrome() {
    const lang = i18n.getLang();
    const ui = COMP_UI[lang];
    document.documentElement.lang = lang;
    document.title = ui.pageTitle;

    byId("comp-brand-sub").textContent = ui.brandSub;
    byId("nav-back-home").textContent = ui.navHome;
    byId("nav-back-builder").textContent = ui.navBuilder;
    byId("nav-link-team").textContent = ui.navTeam;
    byId("nav-link-combat").textContent = ui.navCombat;
    byId("comp-title").textContent = ui.title;
    byId("comp-subtitle").textContent = ui.subtitle;
    dom.nextRoundBtn.textContent = ui.nextRound;
    dom.resetMatchBtn.textContent = ui.resetMatch;
    byId("team-heading").textContent = ui.teamHeading;
    dom.quickAddBtn.textContent = ui.addBtn;
    dom.presetCogBtn.textContent = ui.presetCog;
    dom.presetLocustBtn.textContent = ui.presetLocust;
    byId("resolver-heading").textContent = ui.resolverHeading;
    byId("lbl-attacker").textContent = ui.attacker;
    byId("lbl-weapon").textContent = ui.weapon;
    byId("lbl-defender").textContent = ui.defender;
    byId("lbl-action").textContent = ui.action;
    byId("opt-hold").textContent = ui.hold;
    byId("opt-advance").textContent = ui.advance;
    byId("opt-charge").textContent = ui.charge;
    byId("lbl-cover").textContent = ui.cover;
    byId("lbl-over12").textContent = ui.over12;
    byId("lbl-frontal").textContent = ui.frontal;
    byId("lbl-models").textContent = ui.models;
    byId("prev-lbl-atk").textContent = ui.prevAtk;
    byId("prev-lbl-hit").textContent = ui.prevHit;
    byId("prev-lbl-def").textContent = ui.prevDef;
    byId("prev-lbl-avg").textContent = ui.prevAvg;
    dom.rollCombatBtn.textContent = ui.rollBtn;
    dom.applyWoundsBtn.textContent = ui.applyWounds;
    byId("log-heading").textContent = ui.logHeading;
    dom.clearLogBtn.textContent = ui.clearLog;
    byId("foot-back").querySelector("a").textContent = ui.footBack;
    byId("foot-note").textContent = ui.footNote;

    dom.langBtns.forEach((btn) => btn.classList.toggle("active", btn.dataset.lang === lang));
  }

  function populateUnitSelects(state) {
    const lang = i18n.getLang();
    const sorted = [...data.units].sort((a, b) => a.name[lang].localeCompare(b.name[lang]));
    const optsHtml = sorted
      .map((u) => `<option value="${u.id}">${escapeHtml(u.name[lang])} (${u.points} pts)</option>`)
      .join("");

    dom.quickAddSelect.innerHTML = optsHtml;
    dom.attackerSelect.innerHTML = optsHtml;
    dom.defenderSelect.innerHTML = optsHtml;

    dom.attackerSelect.value = state.attackerUnitId;
    dom.defenderSelect.value = state.defenderUnitId;
    populateWeapons(state);
  }

  function populateWeapons(state) {
    const lang = i18n.getLang();
    const attacker = unitsById[state.attackerUnitId];
    if (!attacker) return;
    dom.weaponSelect.innerHTML = attacker.weapons
      .map((w, idx) => {
        const rulesStr = w.rules.length ? ` [${w.rules.join(", ")}]` : "";
        return `<option value="${idx}">${escapeHtml(w.name[lang])} (${w.range}, A${w.attacks})${escapeHtml(rulesStr)}</option>`;
      })
      .join("");
    const safeIdx = Math.min(state.weaponIndex, attacker.weapons.length - 1);
    dom.weaponSelect.value = String(Math.max(0, safeIdx));
  }

  function renderTeam(state) {
    const lang = i18n.getLang();
    const ui = COMP_UI[lang];

    dom.roundPill.textContent = `${ui.roundLabel} ${state.round} / 4`;

    const totalPts = state.team.reduce((acc, m) => acc + (unitsById[m.unitId]?.points || 0), 0);
    dom.teamSummaryBadge.textContent = `${totalPts} pts`;

    if (!state.team.length) {
      dom.battleTeamList.innerHTML = `<div class="roster-empty">${escapeHtml(ui.emptyTeam)}</div>`;
      return;
    }

    dom.battleTeamList.innerHTML = state.team
      .map((m) => {
        const u = unitsById[m.unitId];
        if (!u) return "";
        const dead = m.wounds <= 0;
        const mv = combat.getUnitMovement(u);
        const isTarget = state.targetInstanceUid === m.uid;

        return `
        <article class="battle-unit-card ${dead ? "battle-unit-card--dead" : ""} ${isTarget ? "battle-unit-card--target" : ""}">
          <div class="battle-unit-top">
            <div class="pool-lead">
              <img class="pool-thumb" src="../${escapeHtml(u.image)}" alt="${escapeHtml(u.name[lang])}" loading="lazy" />
              <div class="pool-info">
                <div class="pool-name">${escapeHtml(u.name[lang])}</div>
                <div class="pool-sub">Q${u.stats.quality} D${u.stats.defense} T${u.stats.tough} | ${escapeHtml(ui.moveFmt(mv))}</div>
              </div>
            </div>
            <div class="qty-controls">
              <button type="button" class="qty-btn" data-hp-minus="${m.uid}" aria-label="-1 HP">-</button>
              <span class="hp-pill">${m.wounds}/${m.maxWounds}</span>
              <button type="button" class="qty-btn" data-hp-plus="${m.uid}" aria-label="+1 HP">+</button>
            </div>
          </div>

          <div class="battle-unit-actions">
            <button type="button" class="chip-toggle ${m.activated ? "chip-toggle--on" : ""}" data-toggle-act="${m.uid}">${escapeHtml(ui.activated)}</button>
            <button type="button" class="chip-toggle ${m.shaken ? "chip-toggle--warn" : ""}" data-toggle-shaken="${m.uid}">${escapeHtml(ui.shaken)}</button>
            <button type="button" class="btn btn--ghost btn--sm" data-morale="${m.uid}" ${dead ? "disabled" : ""}>${escapeHtml(ui.moraleBtn)}</button>
            <button type="button" class="btn btn--secondary btn--sm" data-use-attacker="${m.uid}" ${dead ? "disabled" : ""}>${escapeHtml(ui.attackWith)}</button>
            <button type="button" class="btn btn--ghost btn--sm" data-use-target="${m.uid}" ${dead ? "disabled" : ""}>${escapeHtml(ui.setTarget)}</button>
            <button type="button" class="btn btn--ghost btn--sm" data-remove-member="${m.uid}">${escapeHtml(ui.removeUnit)}</button>
          </div>
        </article>`;
      })
      .join("");
  }

  function renderPreview(state) {
    const attacker = unitsById[state.attackerUnitId];
    const defender = unitsById[state.defenderUnitId];
    if (!attacker || !defender) return;
    const weapon = attacker.weapons[state.weaponIndex] || attacker.weapons[0];

    const preview = combat.computeAttackPreview(attacker, weapon, defender, {
      action: state.action,
      inCover: state.inCover,
      over12: state.over12,
      frontal: state.frontal,
      targetModels: state.targetModels
    });

    dom.prevAttacks.textContent = preview.impactVal > 0 ? `${preview.attacks} + ${preview.impactVal}` : String(preview.attacks);
    dom.prevHit.textContent = `${preview.hitTarget}+`;
    dom.prevDef.textContent = `${preview.normalDefTarget}+`;
    dom.prevAvg.textContent = String(preview.expectedWounds);

    dom.activeRulesBar.innerHTML = preview.activeRules.length
      ? preview.activeRules.map((r) => `<span class="era-tag">${escapeHtml(r)}</span>`).join("")
      : "";
  }

  function renderDicePips(rolls, target) {
    return rolls
      .map((r) => {
        const hit = r === 6 || (r !== 1 && r >= target);
        return `<span class="die-pip ${hit ? "die-pip--hit" : "die-pip--miss"}">${r}</span>`;
      })
      .join("");
  }

  function renderCombatResult(state) {
    const ui = COMP_UI[i18n.getLang()];
    const res = state.lastResult;
    if (!res) {
      dom.combatResultBox.innerHTML = "";
      dom.applyWoundsBtn.disabled = true;
      return;
    }

    dom.applyWoundsBtn.disabled = !(res.totalWounds > 0 && state.targetInstanceUid);

    const alerts = [];
    if (res.preview.hasLimited) alerts.push(ui.limitedAlert);
    if (res.preview.selfDestruct > 0) alerts.push(ui.selfDestructAlert);
    if (res.preview.hasMutate && res.totalWounds > 0) alerts.push(ui.mutateAlert);

    dom.combatResultBox.innerHTML = `
      <div class="result-headline">
        <span>${escapeHtml(ui.finalWounds)}:</span>
        <strong class="result-wounds-num">${res.totalWounds}</strong>
      </div>
      ${res.totalWounds === 0 ? `<p class="result-note">${escapeHtml(ui.zeroWounds)}</p>` : ""}
      <div class="dice-rows">
        <div class="dice-row">
          <span class="dice-lbl">${escapeHtml(ui.attackRolls)} (${res.preview.hitTarget}+):</span>
          <div class="dice-group">${renderDicePips(res.attackRolls, res.preview.hitTarget)}</div>
        </div>
        ${res.impactHits > 0 ? `<div class="dice-row"><span class="dice-lbl">${escapeHtml(ui.impactAuto)}:</span><strong>+${res.impactHits}</strong></div>` : ""}
        ${res.normalSaves.length ? `<div class="dice-row"><span class="dice-lbl">${escapeHtml(ui.saveRolls)} (${res.preview.normalDefTarget}+):</span><div class="dice-group">${renderDicePips(res.normalSaves, res.preview.normalDefTarget)}</div></div>` : ""}
        ${res.rendingSaves.length ? `<div class="dice-row"><span class="dice-lbl">${escapeHtml(ui.rendingSaves)} (${res.preview.rendingDefTarget}+):</span><div class="dice-group">${renderDicePips(res.rendingSaves, res.preview.rendingDefTarget)}</div></div>` : ""}
        ${res.regenRolls.length ? `<div class="dice-row"><span class="dice-lbl">${escapeHtml(ui.regenRolls)}:</span><div class="dice-group">${renderDicePips(res.regenRolls, 5)}</div></div>` : ""}
      </div>
      ${alerts.length ? `<div class="result-alerts">${alerts.map((a) => `<p>${escapeHtml(a)}</p>`).join("")}</div>` : ""}
    `;
  }

  function renderLog(state) {
    const ui = COMP_UI[i18n.getLang()];
    if (!state.log.length) {
      dom.combatLogList.innerHTML = `<li class="log-empty">${escapeHtml(ui.emptyLog)}</li>`;
      return;
    }
    dom.combatLogList.innerHTML = state.log
      .map((entry) => `<li class="log-entry"><span class="era-tag">R${entry.round}</span> <span>${escapeHtml(entry.text)}</span></li>`)
      .join("");
  }

  // Subscriptions
  store.subscribe("lang", (state) => {
    renderChrome();
    populateUnitSelects(state);
    renderTeam(state);
    renderPreview(state);
    renderCombatResult(state);
    renderLog(state);
  });

  store.subscribe("team", (state) => {
    persistMatch(state);
    renderTeam(state);
    renderCombatResult(state);
  });

  store.subscribe("preview", (state) => {
    renderPreview(state);
  });

  store.subscribe("result", (state) => {
    persistMatch(state);
    renderCombatResult(state);
    renderLog(state);
  });

  // Event Wiring
  dom.langBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (i18n.setLang(btn.dataset.lang)) store.notify("lang");
    });
  });

  dom.mobileMenuBtn.addEventListener("click", () => {
    const open = dom.navLinks.classList.toggle("open");
    dom.mobileMenuBtn.setAttribute("aria-expanded", String(open));
  });

  dom.nextRoundBtn.addEventListener("click", () => {
    const state = store.getState();
    const ui = COMP_UI[i18n.getLang()];
    if (state.round >= 4) {
      showToast(ui.matchEndToast);
      return;
    }
    const nextRound = state.round + 1;
    const resetTeam = state.team.map((m) => ({ ...m, activated: false }));
    store.setState({ round: nextRound, team: resetTeam }, "team");
    showToast(ui.roundToast(nextRound));
  });

  dom.resetMatchBtn.addEventListener("click", () => {
    const savedRoster = domain.sanitizeRoster(storage.getJson(ROSTER_STORAGE_KEY, []), unitsById);
    const freshTeam = expandRosterToInstances(savedRoster);
    store.setState(
      { round: 1, team: freshTeam, log: [], lastResult: null, targetInstanceUid: null },
      ["team", "result"]
    );
  });

  dom.quickAddBtn.addEventListener("click", () => {
    const unitId = dom.quickAddSelect.value;
    const u = unitsById[unitId];
    if (!u) return;
    const state = store.getState();
    const next = [
      ...state.team,
      {
        uid: `m_${Date.now()}_${unitId}`,
        unitId,
        wounds: u.stats.tough,
        maxWounds: u.stats.tough,
        activated: false,
        shaken: false
      }
    ];
    store.setState({ team: next }, "team");
  });

  function loadScenarioPreset(forceIndex) {
    const sc = data.scenarios[0]; // Classic 300pt Skirmish
    const force = sc.forces[forceIndex];
    const team = expandRosterToInstances(force.units.map((u) => ({ id: u.id, qty: u.qty })));
    store.setState(
      {
        round: 1,
        team,
        attackerUnitId: team[0]?.unitId || "cgo_marcus_fenix",
        weaponIndex: 0
      },
      ["team", "preview"]
    );
    populateUnitSelects(store.getState());
  }

  dom.presetCogBtn.addEventListener("click", () => loadScenarioPreset(0));
  dom.presetLocustBtn.addEventListener("click", () => loadScenarioPreset(1));

  dom.battleTeamList.addEventListener("click", (e) => {
    const state = store.getState();
    const lang = i18n.getLang();
    const ui = COMP_UI[lang];

    const hpMinus = e.target.closest("[data-hp-minus]");
    if (hpMinus) {
      const uid = hpMinus.dataset.hpMinus;
      const next = state.team.map((m) => (m.uid === uid ? { ...m, wounds: Math.max(0, m.wounds - 1) } : m));
      return store.setState({ team: next }, "team");
    }

    const hpPlus = e.target.closest("[data-hp-plus]");
    if (hpPlus) {
      const uid = hpPlus.dataset.hpPlus;
      const next = state.team.map((m) => (m.uid === uid ? { ...m, wounds: Math.min(m.maxWounds, m.wounds + 1) } : m));
      return store.setState({ team: next }, "team");
    }

    const toggleAct = e.target.closest("[data-toggle-act]");
    if (toggleAct) {
      const uid = toggleAct.dataset.toggleAct;
      const next = state.team.map((m) => (m.uid === uid ? { ...m, activated: !m.activated } : m));
      return store.setState({ team: next }, "team");
    }

    const toggleShaken = e.target.closest("[data-toggle-shaken]");
    if (toggleShaken) {
      const uid = toggleShaken.dataset.toggleShaken;
      const next = state.team.map((m) => (m.uid === uid ? { ...m, shaken: !m.shaken } : m));
      return store.setState({ team: next }, "team");
    }

    const moraleBtn = e.target.closest("[data-morale]");
    if (moraleBtn) {
      const uid = moraleBtn.dataset.morale;
      const member = state.team.find((m) => m.uid === uid);
      if (!member) return;
      const unit = unitsById[member.unitId];
      const check = combat.resolveMoraleCheck(unit);
      const nextTeam = state.team.map((m) => (m.uid === uid ? { ...m, shaken: !check.passed } : m));
      const rollTxt = check.reroll != null ? `${check.firstRoll} -> ${check.reroll} (Fearless)` : `${check.firstRoll}`;
      const msg = `${unit.name[lang]}: ${check.passed ? ui.moralePass : ui.moraleFail} (${rollTxt} vs ${check.target}+)`;
      const nextLog = [{ round: state.round, text: msg }, ...state.log];
      store.setState({ team: nextTeam, log: nextLog }, ["team", "result"]);
      showToast(msg);
      return;
    }

    const useAtk = e.target.closest("[data-use-attacker]");
    if (useAtk) {
      const member = state.team.find((m) => m.uid === useAtk.dataset.useAttacker);
      if (!member) return;
      dom.attackerSelect.value = member.unitId;
      store.setState({ attackerUnitId: member.unitId, weaponIndex: 0 }, "preview");
      populateWeapons(store.getState());
      byId("combat-resolver").scrollIntoView({ behavior: "smooth" });
      return;
    }

    const useTgt = e.target.closest("[data-use-target]");
    if (useTgt) {
      const member = state.team.find((m) => m.uid === useTgt.dataset.useTarget);
      if (!member) return;
      dom.defenderSelect.value = member.unitId;
      store.setState({ defenderUnitId: member.unitId, targetInstanceUid: member.uid }, ["team", "preview"]);
      return;
    }

    const removeBtn = e.target.closest("[data-remove-member]");
    if (removeBtn) {
      const uid = removeBtn.dataset.removeMember;
      const next = state.team.filter((m) => m.uid !== uid);
      store.setState(
        { team: next, targetInstanceUid: state.targetInstanceUid === uid ? null : state.targetInstanceUid },
        "team"
      );
    }
  });

  dom.attackerSelect.addEventListener("change", (e) => {
    store.setState({ attackerUnitId: e.target.value, weaponIndex: 0, lastResult: null }, ["preview", "result"]);
    populateWeapons(store.getState());
  });

  dom.weaponSelect.addEventListener("change", (e) => {
    store.setState({ weaponIndex: Number(e.target.value) || 0 }, "preview");
  });

  dom.defenderSelect.addEventListener("change", (e) => {
    store.setState({ defenderUnitId: e.target.value, targetInstanceUid: null }, ["team", "preview"]);
  });

  dom.actionSelect.addEventListener("change", (e) => {
    store.setState({ action: e.target.value }, "preview");
  });

  dom.modCover.addEventListener("change", (e) => store.setState({ inCover: e.target.checked }, "preview"));
  dom.modOver12.addEventListener("change", (e) => store.setState({ over12: e.target.checked }, "preview"));
  dom.modFrontal.addEventListener("change", (e) => store.setState({ frontal: e.target.checked }, "preview"));
  dom.modModels.addEventListener("change", (e) => store.setState({ targetModels: Number(e.target.value) || 1 }, "preview"));

  dom.rollCombatBtn.addEventListener("click", () => {
    const state = store.getState();
    const lang = i18n.getLang();
    const attacker = unitsById[state.attackerUnitId];
    const defender = unitsById[state.defenderUnitId];
    if (!attacker || !defender) return;
    const weapon = attacker.weapons[state.weaponIndex] || attacker.weapons[0];

    const result = combat.resolveAttack(attacker, weapon, defender, {
      action: state.action,
      inCover: state.inCover,
      over12: state.over12,
      frontal: state.frontal,
      targetModels: state.targetModels
    });

    const summary = `${attacker.name[lang]} (${weapon.name[lang]}) -> ${defender.name[lang]}: ${result.totalHits} hits, ${result.totalWounds} wounds`;
    store.setState({ lastResult: result, log: [{ round: state.round, text: summary }, ...state.log] }, "result");
  });

  dom.applyWoundsBtn.addEventListener("click", () => {
    const state = store.getState();
    if (!state.lastResult || !state.targetInstanceUid) return;
    const dmg = state.lastResult.totalWounds;
    const next = state.team.map((m) =>
      m.uid === state.targetInstanceUid ? { ...m, wounds: Math.max(0, m.wounds - dmg) } : m
    );
    store.setState({ team: next, lastResult: null }, ["team", "result"]);
  });

  dom.clearLogBtn.addEventListener("click", () => {
    store.setState({ log: [] }, "result");
  });

  // Boot
  store.notify("lang");
})(window);
