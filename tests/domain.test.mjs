import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const data = require("../js/data.js");
const domain = require("../js/domain.js");
const { createI18n } = require("../js/i18n.js");
const { createStorageAdapter, createStore } = require("../js/store.js");

const unitsById = domain.indexById(data.units);

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v))
  };
}

test("Dataset integrity: 33 units, 5 scenarios, 24 glossary rules, zero broken references", () => {
  assert.equal(data.units.length, 33);
  assert.equal(data.scenarios.length, 5);
  assert.equal(data.glossary.length, 24);
  assert.equal(data.scaleGuide.length, 5);

  for (const sc of data.scenarios) {
    for (const force of sc.forces) {
      for (const entry of force.units) {
        assert.ok(unitsById[entry.id], `Missing unit in scenario ${sc.id}: ${entry.id}`);
      }
    }
  }

  for (const unit of data.units) {
    assert.ok(unit.image, `Missing image field on unit ${unit.id}`);
    const imgPath = path.join(rootDir, unit.image);
    assert.ok(fs.existsSync(imgPath), `Missing image file on disk: ${unit.image}`);
    assert.ok(fs.statSync(imgPath).size > 1000, `Image file looks empty/corrupt: ${unit.image}`);
    const allRules = [...unit.specialRules, ...unit.weapons.flatMap((w) => w.rules)];
    for (const rule of allRules) {
      assert.ok(
        domain.findGlossaryEntry(data.glossary, rule),
        `Missing glossary entry for rule: ${rule} on unit ${unit.id}`
      );
    }
  }
});

test("Domain: filterAndSortUnits filters by faction, era, query and applies sort strategies", () => {
  const lambent = domain.filterAndSortUnits(data.units, { faction: "lambent", lang: "en" });
  assert.equal(lambent.length, 4);
  assert.ok(lambent[0].points <= lambent[lambent.length - 1].points);

  const desc = domain.filterAndSortUnits(data.units, {
    faction: "locust",
    sort: "points-desc",
    lang: "es"
  });
  assert.equal(desc[0].id, "locust_corpser");

  const snipers = domain.filterAndSortUnits(data.units, { query: "Longshot", lang: "en" });
  assert.equal(snipers.length, 2);

  const gow1 = domain.filterAndSortUnits(data.units, { era: "gow1", lang: "en" });
  const gow2 = domain.filterAndSortUnits(data.units, { era: "gow2", lang: "en" });
  const gow3 = domain.filterAndSortUnits(data.units, { era: "gow3", lang: "en" });
  assert.equal(gow1.length, 18);
  assert.equal(gow2.length, 8);
  assert.equal(gow3.length, 7);
  assert.equal(gow1.length + gow2.length + gow3.length, data.units.length);
});

test("Domain: glossary rule normalization resolves parameterized rules", () => {
  assert.equal(domain.normalizeRuleKey("AP(2)"), "AP(X)");
  assert.equal(domain.normalizeRuleKey("Self-Destruct(3)"), "Self-Destruct(X)");
  assert.equal(domain.findGlossaryEntry(data.glossary, "Deadly(3)")?.key, "Deadly(X)");
  assert.equal(domain.findGlossaryEntry(data.glossary, "Mutate")?.key, "Mutate");
});

test("Domain: immutable roster transitions and budget summary", () => {
  let roster = [];
  roster = domain.addUnit(roster, "cgo_marcus_fenix", unitsById);
  roster = domain.addUnit(roster, "cgo_marcus_fenix", unitsById);
  roster = domain.addUnit(roster, "cgo_anthony_carmine", unitsById);

  assert.deepEqual(roster, [
    { id: "cgo_marcus_fenix", qty: 2 },
    { id: "cgo_anthony_carmine", qty: 1 }
  ]);

  const summary = domain.calculateRosterSummary(roster, unitsById, 250);
  assert.equal(summary.totalPoints, 260);
  assert.equal(summary.totalModels, 3);
  assert.equal(summary.isOverBudget, true);
  assert.equal(summary.ratio, 1);

  roster = domain.updateUnitQuantity(roster, "cgo_marcus_fenix", -1);
  const validSummary = domain.calculateRosterSummary(roster, unitsById, 250);
  assert.equal(validSummary.totalPoints, 145);
  assert.equal(validSummary.isOverBudget, false);
});

test("Domain: escapeHtml prevents XSS injection", () => {
  assert.equal(
    domain.escapeHtml(`<script>alert("x")</script>`),
    "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;"
  );
});

test("I18n: resolves URL, storage, and switches languages with persistence", () => {
  const storage = createStorageAdapter(createMemoryStorage());
  const i18n = createI18n({
    dictionaries: data.ui,
    defaultLang: "es",
    storage,
    search: "?lang=en"
  });

  assert.equal(i18n.getLang(), "en");
  assert.equal(i18n.t("nav.rules"), "Rules");

  assert.equal(i18n.setLang("es"), true);
  assert.equal(i18n.getLang(), "es");
  assert.equal(i18n.t("nav.rules"), "Reglas");
  assert.equal(storage.get("gow_wg_lang"), "es");
});

test("Store: Observer/Pub-Sub notifies only subscribed topics", () => {
  const store = createStore({ count: 0, faction: "cog" });
  let rosterCalls = 0;
  let poolCalls = 0;

  store.subscribe("builder:roster", () => {
    rosterCalls += 1;
  });
  store.subscribe("builder:pool", () => {
    poolCalls += 1;
  });

  store.setState({ count: 1 }, "builder:roster");
  assert.equal(rosterCalls, 1);
  assert.equal(poolCalls, 0);

  store.setState({ faction: "locust" }, ["builder:pool", "builder:roster"]);
  assert.equal(rosterCalls, 2);
  assert.equal(poolCalls, 1);
});
