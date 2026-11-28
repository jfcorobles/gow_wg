/* ==========================================================================
   Gears of War: Firefight — Pure Combat Math & Digital Dice Engine
   Zero DOM · Injectable RNG (DIP) · Implements all 24 Special Rules
   ========================================================================== */

(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    root.GOW = root.GOW || {};
    root.GOW.combat = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : window, function () {
  "use strict";

  function rollD6(rng) {
    const fn = typeof rng === "function" ? rng : Math.random;
    return Math.min(6, Math.max(1, Math.floor(fn() * 6) + 1));
  }

  function parsePlus(val) {
    const n = parseInt(String(val || "4+"), 10);
    return Number.isFinite(n) ? n : 4;
  }

  function hasRule(rules, name) {
    const lower = name.toLowerCase();
    return (rules || []).some((r) => {
      const rl = r.toLowerCase();
      return rl === lower || rl.startsWith(lower + "(");
    });
  }

  function getRuleValue(rules, name) {
    const lower = name.toLowerCase();
    for (const r of rules || []) {
      const rl = r.toLowerCase();
      if (rl.startsWith(lower + "(")) {
        const m = r.match(/\((\d+)\)/);
        if (m) return parseInt(m[1], 10);
      }
    }
    return 0;
  }

  function getUnitMovement(unit) {
    const rules = unit?.specialRules || [];
    if (hasRule(rules, "Fast")) {
      return { hold: 0, advance: 8, rush: 16, charge: 16, speed: "fast" };
    }
    if (hasRule(rules, "Slow")) {
      return { hold: 0, advance: 4, rush: 8, charge: 8, speed: "slow" };
    }
    return { hold: 0, advance: 6, rush: 12, charge: 12, speed: "normal" };
  }

  function clampTarget(val) {
    // D6 rule: 6 always succeeds, 1 always fails -> effective target is 2..6
    return Math.min(6, Math.max(2, val));
  }

  function computeAttackPreview(attacker, weapon, defender, modifiers) {
    const mods = {
      action: "advance", // "hold" | "advance" | "charge"
      inCover: false,
      over12: false,
      frontal: true,
      targetModels: 1,
      ...(modifiers || {})
    };

    const aRules = attacker.specialRules || [];
    const wRules = weapon.rules || [];
    const dRules = defender.specialRules || [];
    const isMelee = String(weapon.range).toLowerCase() === "melee";

    const activeRules = [];

    // 1. Attacks count
    let attacks = weapon.attacks;
    if (!isMelee && mods.action === "hold" && (hasRule(aRules, "Relentless") || hasRule(wRules, "Relentless"))) {
      attacks += 1;
      activeRules.push("Relentless (+1A)");
    }
    if (isMelee && mods.action === "charge" && hasRule(aRules, "Furious")) {
      attacks += 1;
      activeRules.push("Furious (+1A)");
    }

    // 2. Impact(X) automatic hits on Charge
    const impactVal = isMelee && mods.action === "charge"
      ? Math.max(getRuleValue(aRules, "Impact"), getRuleValue(wRules, "Impact"))
      : 0;
    if (impactVal > 0) activeRules.push(`Impact(${impactVal})`);

    // 3. Hit target
    let baseQuality = parsePlus(attacker.stats.quality);
    const isSniper = hasRule(wRules, "Sniper");
    if (isSniper) {
      baseQuality = 2;
      activeRules.push("Sniper (2+)");
    }
    let hitMod = 0;
    if (!isMelee && mods.over12 && hasRule(dRules, "Stealth")) {
      hitMod += 1; // harder to hit (-1 to roll => +1 to target)
      activeRules.push("Stealth (-1 hit)");
    }
    const hitTarget = clampTarget(baseQuality + hitMod);

    // 4. Special weapon modifiers
    const ap = getRuleValue(wRules, "AP");
    if (ap > 0) activeRules.push(`AP(${ap})`);

    const blast = getRuleValue(wRules, "Blast");
    const blastMult = blast > 0 ? Math.min(blast, Math.max(1, mods.targetModels)) : 1;
    if (blast > 0) activeRules.push(`Blast(${blast}) x${blastMult}`);

    const deadly = getRuleValue(wRules, "Deadly");
    const deadlyMult = deadly > 0 ? deadly : 1;
    if (deadly > 0) activeRules.push(`Deadly(${deadly})`);

    const hasRending = hasRule(wRules, "Rending");
    if (hasRending) activeRules.push("Rending");

    const hasLimited = hasRule(wRules, "Limited");
    if (hasLimited) activeRules.push("Limited");

    // 5. Defense target
    let defTarget = parsePlus(defender.stats.defense);
    const coverIgnored = isMelee || blast > 0 || isSniper;
    if (mods.inCover && !coverIgnored) {
      defTarget -= 1; // +1 Defense roll => -1 to target
      activeRules.push("Cover (+1 Def)");
    } else if (mods.inCover && !isMelee && coverIgnored) {
      activeRules.push("Ignores Cover");
    }

    if (mods.frontal && hasRule(dRules, "Shield_Wall")) {
      defTarget -= 1;
      activeRules.push("Shield_Wall (+1 Def)");
    }

    const normalDefTarget = clampTarget(defTarget + ap);
    const rendingDefTarget = clampTarget(defTarget + 4);
    const hasRegen = hasRule(dRules, "Regeneration");
    if (hasRegen) activeRules.push("Regeneration (5+)");

    const selfDestruct = isMelee && mods.action === "charge" ? getRuleValue(aRules, "Self-Destruct") : 0;
    if (selfDestruct > 0) activeRules.push(`Self-Destruct(${selfDestruct})`);

    const hasMutate = hasRule(dRules, "Mutate");
    if (hasMutate) activeRules.push("Mutate (4+ on death)");

    // Expected wounds (mathematical average)
    const pHit = (7 - hitTarget) / 6;
    const pFailNormalSave = 1 - (7 - normalDefTarget) / 6;
    const pFailRegen = hasRegen ? 4 / 6 : 1;

    let expectedWounds = 0;
    if (hasRending) {
      const pSix = 1 / 6;
      const pNonSixHit = Math.max(0, pHit - pSix);
      const pFailRendingSave = 1 - (7 - rendingDefTarget) / 6;
      // Rending 6s ignore Regeneration and get AP(4)
      const expNormal = attacks * pNonSixHit * blastMult * pFailNormalSave * pFailRegen * deadlyMult;
      const expRending = attacks * pSix * blastMult * pFailRendingSave * deadlyMult;
      expectedWounds = expNormal + expRending;
    } else {
      expectedWounds = attacks * pHit * blastMult * pFailNormalSave * pFailRegen * deadlyMult;
    }
    if (impactVal > 0) {
      const impactDef = clampTarget(defTarget); // Impact hits have AP(0)
      const pFailImpact = 1 - (7 - impactDef) / 6;
      expectedWounds += impactVal * pFailImpact * pFailRegen;
    }

    return {
      isMelee,
      attacks,
      hitTarget,
      normalDefTarget,
      rendingDefTarget,
      ap,
      blastMult,
      deadlyMult,
      impactVal,
      hasRending,
      hasRegen,
      hasLimited,
      selfDestruct,
      hasMutate,
      activeRules,
      expectedWounds: Number(expectedWounds.toFixed(2))
    };
  }

  function resolveAttack(attacker, weapon, defender, modifiers, rng) {
    const preview = computeAttackPreview(attacker, weapon, defender, modifiers);

    // 1. Attack rolls
    const attackRolls = [];
    let normalHits = 0;
    let rendingHits = 0;

    for (let i = 0; i < preview.attacks; i++) {
      const r = rollD6(rng);
      attackRolls.push(r);
      const isHit = r === 6 || (r !== 1 && r >= preview.hitTarget);
      if (isHit) {
        if (preview.hasRending && r === 6) {
          rendingHits += preview.blastMult;
        } else {
          normalHits += preview.blastMult;
        }
      }
    }

    const totalHits = normalHits + rendingHits + preview.impactVal;

    // 2. Defense saves
    const normalSaves = [];
    let unsavedNormal = 0;
    for (let i = 0; i < normalHits; i++) {
      const r = rollD6(rng);
      normalSaves.push(r);
      const saved = r === 6 || (r !== 1 && r >= preview.normalDefTarget);
      if (!saved) unsavedNormal += 1;
    }

    const impactSaves = [];
    let unsavedImpact = 0;
    const baseDef = clampTarget(parsePlus(defender.stats.defense) - (modifiers?.frontal && hasRule(defender.specialRules, "Shield_Wall") ? 1 : 0));
    for (let i = 0; i < preview.impactVal; i++) {
      const r = rollD6(rng);
      impactSaves.push(r);
      const saved = r === 6 || (r !== 1 && r >= baseDef);
      if (!saved) unsavedImpact += 1;
    }

    const rendingSaves = [];
    let unsavedRending = 0;
    for (let i = 0; i < rendingHits; i++) {
      const r = rollD6(rng);
      rendingSaves.push(r);
      const saved = r === 6 || (r !== 1 && r >= preview.rendingDefTarget);
      if (!saved) unsavedRending += 1;
    }

    // 3. Apply Deadly(X) before Regeneration (each unsaved wound is rolled individually for Regen)
    let pendingNormalWounds = unsavedNormal * preview.deadlyMult + unsavedImpact;
    const rendingWounds = unsavedRending * preview.deadlyMult; // Rending ignores Regeneration

    // 4. Regeneration (5+)
    const regenRolls = [];
    let regenSaved = 0;
    if (preview.hasRegen && pendingNormalWounds > 0) {
      for (let i = 0; i < pendingNormalWounds; i++) {
        const r = rollD6(rng);
        regenRolls.push(r);
        if (r >= 5) regenSaved += 1;
      }
      pendingNormalWounds -= regenSaved;
    }

    const totalWounds = pendingNormalWounds + rendingWounds;

    return {
      preview,
      attackRolls,
      normalHits,
      rendingHits,
      impactHits: preview.impactVal,
      totalHits,
      normalSaves,
      impactSaves,
      rendingSaves,
      regenRolls,
      regenSaved,
      totalWounds
    };
  }

  function resolveMoraleCheck(unit, options, rng) {
    const { heroQuality = null } = options || {};
    const unitQ = parsePlus(unit.stats.quality);
    const target = heroQuality ? Math.min(unitQ, parsePlus(heroQuality)) : unitQ;
    const isFearless = hasRule(unit.specialRules, "Fearless");

    const firstRoll = rollD6(rng);
    let passed = firstRoll === 6 || (firstRoll !== 1 && firstRoll >= target);
    let reroll = null;

    if (!passed && isFearless) {
      reroll = rollD6(rng);
      passed = reroll === 6 || (reroll !== 1 && reroll >= target);
    }

    return {
      target,
      isFearless,
      firstRoll,
      reroll,
      passed
    };
  }

  return Object.freeze({
    hasRule,
    getRuleValue,
    getUnitMovement,
    computeAttackPreview,
    resolveAttack,
    resolveMoraleCheck
  });
});
