import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const data = require("../js/data.js");
const domain = require("../js/domain.js");
const combat = require("../js/combat.js");

const byId = domain.indexById(data.units);

function seqRng(d6Values) {
  let i = 0;
  return () => {
    const v = d6Values[i % d6Values.length];
    i += 1;
    return (v - 0.5) / 6;
  };
}

test("Combat: getUnitMovement computes Fast, Slow, and Normal distances automatically", () => {
  assert.deepEqual(combat.getUnitMovement(byId.cgo_marcus_fenix), {
    hold: 0,
    advance: 6,
    rush: 12,
    charge: 12,
    speed: "normal"
  });
  assert.deepEqual(combat.getUnitMovement(byId.cgo_dominic_santiago), {
    hold: 0,
    advance: 8,
    rush: 16,
    charge: 16,
    speed: "fast"
  });
  assert.deepEqual(combat.getUnitMovement(byId.locust_boomer), {
    hold: 0,
    advance: 4,
    rush: 8,
    charge: 8,
    speed: "slow"
  });
});

test("Combat: Relentless (+1A on Hold) and Cover (+1 Def) apply accurately", () => {
  const clayton = byId.cgo_clayton_carmine; // Mulcher: A4, AP(1), Relentless
  const drone = byId.locust_drone; // Def 4+
  const mulcher = clayton.weapons[0];

  const preview = combat.computeAttackPreview(clayton, mulcher, drone, {
    action: "hold",
    inCover: true
  });

  assert.equal(preview.attacks, 5); // 4 + 1 Relentless
  assert.equal(preview.hitTarget, 3);
  assert.equal(preview.normalDefTarget, 4); // 4+ -1 (Cover) +1 (AP1) = 4+
});

test("Combat: Sniper hits on 2+ and ignores Cover, while Stealth applies -1 over 12\"", () => {
  const sniper = byId.cgo_gear_francotirador; // Longshot: AP(2), Sniper
  const theron = byId.locust_guardia_theron; // Def 3+, Stealth
  const longshot = sniper.weapons[0];

  const preview = combat.computeAttackPreview(sniper, longshot, theron, {
    action: "hold",
    inCover: true,
    over12: true
  });

  assert.equal(preview.hitTarget, 3); // Sniper 2+ with Stealth (-1 hit => 3+)
  assert.equal(preview.normalDefTarget, 5); // 3+ + AP(2) = 5+ (Cover ignored!)
});

test("Combat: Furious (+1A) and Impact(X) trigger on Melee Charge", () => {
  const cole = byId.cgo_augustus_cole; // Thrashball Tackle: A3, Impact(2), Furious
  const drone = byId.locust_drone;
  const melee = cole.weapons[1];

  const preview = combat.computeAttackPreview(cole, melee, drone, { action: "charge" });
  assert.equal(preview.attacks, 4); // 3 + 1 Furious
  assert.equal(preview.impactVal, 2);
});

test("Combat: Rending 6s get AP(4) and bypass Regeneration", () => {
  const skorge = byId.locust_skorge; // Chainsaw Staff: A5, AP(3), Rending
  const berserker = byId.locust_berserker; // Def 2+, Regeneration
  const staff = skorge.weapons[1];

  // 5 attack rolls: [6, 1, 1, 1, 1] -> 1 rending hit (AP4 -> Def 6+), defense save roll [5] fails -> 1 wound, no regen roll!
  const result = combat.resolveAttack(skorge, staff, berserker, { action: "advance" }, seqRng([6, 1, 1, 1, 1, 5]));
  assert.equal(result.rendingHits, 1);
  assert.equal(result.regenRolls.length, 0);
  assert.equal(result.totalWounds, 1);
});

test("Combat: Shield_Wall gives +1 Defense on frontal attacks and Deadly(3) multiplies wounds", () => {
  const theron = byId.locust_guardia_theron; // Torque Bow: A1, AP(2), Deadly(3)
  const mauler = byId.locust_mauler; // Def 2+, Shield_Wall
  const bow = theron.weapons[0];

  const preview = combat.computeAttackPreview(theron, bow, mauler, { frontal: true });
  // Def 2+ -1 (Shield_Wall) +2 (AP2) = 3+
  assert.equal(preview.normalDefTarget, 3);
  assert.equal(preview.deadlyMult, 3);

  // Attack roll [4] hits (3+), Save roll [2] fails (3+) -> 3 wounds
  const result = combat.resolveAttack(theron, bow, mauler, { frontal: true }, seqRng([4, 2]));
  assert.equal(result.totalWounds, 3);
});

test("Combat: Morale check applies Fearless automatic re-roll", () => {
  const marcus = byId.cgo_marcus_fenix; // Quality 3+, Fearless
  const res = combat.resolveMoraleCheck(marcus, {}, seqRng([1, 5]));
  assert.equal(res.firstRoll, 1);
  assert.equal(res.reroll, 5);
  assert.equal(res.passed, true);
});
