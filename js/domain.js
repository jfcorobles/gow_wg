/* ==========================================================================
   Gears of War: Firefight — Pure Domain Layer (Zero DOM, 100% Testable)
   Patterns: Strategy (sorting), Pure Functions (immutable state transitions)
   ========================================================================== */

(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    root.GOW = root.GOW || {};
    root.GOW.domain = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : window, function () {
  "use strict";

  const SORT_STRATEGIES = Object.freeze({
    "points-asc": (lang) => (a, b) =>
      a.points - b.points || a.name[lang].localeCompare(b.name[lang]),
    "points-desc": (lang) => (a, b) =>
      b.points - a.points || a.name[lang].localeCompare(b.name[lang]),
    name: (lang) => (a, b) => a.name[lang].localeCompare(b.name[lang])
  });

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function indexById(items) {
    return Object.fromEntries(items.map((item) => [item.id, item]));
  }

  function normalizeRuleKey(rawRule) {
    return String(rawRule || "").replace(/\(\d+\)/, "(X)").trim();
  }

  function findGlossaryEntry(glossary, rawRule) {
    const exact = String(rawRule || "").trim().toLowerCase();
    const normalized = normalizeRuleKey(rawRule).toLowerCase();
    return (
      glossary.find((entry) => entry.key.toLowerCase() === exact) ||
      glossary.find((entry) => entry.key.toLowerCase() === normalized) ||
      null
    );
  }

  function filterAndSortUnits(units, options) {
    const {
      faction = "all",
      era = "all",
      query = "",
      sort = "points-asc",
      lang = "es"
    } = options || {};

    const normalizedQuery = query.trim().toLowerCase();

    const filtered = units.filter((unit) => {
      if (faction !== "all" && unit.faction !== faction) return false;
      if (era !== "all" && unit.era !== era) return false;
      if (normalizedQuery) {
        const searchable = [
          unit.name.es,
          unit.name.en,
          unit.role.es,
          unit.role.en,
          ...unit.specialRules,
          ...unit.weapons.flatMap((w) => [w.name.es, w.name.en, ...w.rules])
        ]
          .join(" ")
          .toLowerCase();
        if (!searchable.includes(normalizedQuery)) return false;
      }
      return true;
    });

    const strategyFactory = SORT_STRATEGIES[sort] || SORT_STRATEGIES["points-asc"];
    return [...filtered].sort(strategyFactory(lang));
  }

  function filterGlossary(glossary, options) {
    const { era = "all", query = "" } = options || {};
    const normalizedQuery = query.trim().toLowerCase();

    return glossary.filter((entry) => {
      if (era !== "all" && entry.era !== era) return false;
      if (normalizedQuery) {
        const searchable = `${entry.key} ${entry.es} ${entry.en}`.toLowerCase();
        if (!searchable.includes(normalizedQuery)) return false;
      }
      return true;
    });
  }

  function addUnit(roster, unitId, unitsById) {
    if (!unitsById[unitId]) return roster;
    const exists = roster.some((item) => item.id === unitId);
    if (exists) {
      return roster.map((item) =>
        item.id === unitId ? { ...item, qty: item.qty + 1 } : item
      );
    }
    return [...roster, { id: unitId, qty: 1 }];
  }

  function updateUnitQuantity(roster, unitId, delta) {
    return roster
      .map((item) =>
        item.id === unitId ? { ...item, qty: item.qty + delta } : item
      )
      .filter((item) => item.qty > 0);
  }

  function sanitizeRoster(rawList, unitsById) {
    if (!Array.isArray(rawList)) return [];
    return rawList
      .filter((item) => item && unitsById[item.id] && Number(item.qty) > 0)
      .map((item) => ({ id: item.id, qty: Math.floor(Number(item.qty)) }));
  }

  function calculateRosterSummary(roster, unitsById, limit) {
    let totalPoints = 0;
    let totalModels = 0;

    for (const item of roster) {
      const unit = unitsById[item.id];
      if (!unit) continue;
      totalPoints += unit.points * item.qty;
      totalModels += item.qty;
    }

    const safeLimit = Math.max(1, Number(limit) || 300);
    const ratio = Math.min(1, totalPoints / safeLimit);

    return {
      totalPoints,
      totalModels,
      ratio,
      isOverBudget: totalPoints > safeLimit
    };
  }

  function formatRosterText(roster, unitsById, limit, lang, getFactionLabel) {
    const summary = calculateRosterSummary(roster, unitsById, limit);
    const header = `=== GEARS OF WAR: FIREFIGHT (${limit} pts) ===`;
    const rows = roster
      .map((item) => {
        const unit = unitsById[item.id];
        if (!unit) return null;
        const subtotal = unit.points * item.qty;
        const fLabel = getFactionLabel(unit.faction);
        return `- ${item.qty}x ${unit.name[lang]} [${fLabel}] (${subtotal} pts | Q${unit.stats.quality}/D${unit.stats.defense}/T${unit.stats.tough})`;
      })
      .filter(Boolean);

    return [header, ...rows, `TOTAL: ${summary.totalPoints} / ${limit} pts`].join("\n");
  }

  return Object.freeze({
    SORT_STRATEGIES,
    escapeHtml,
    indexById,
    normalizeRuleKey,
    findGlossaryEntry,
    filterAndSortUnits,
    filterGlossary,
    addUnit,
    updateUnitQuantity,
    sanitizeRoster,
    calculateRosterSummary,
    formatRosterText
  });
});
