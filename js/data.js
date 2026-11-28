/* ==========================================================================
   Gears of War: Firefight — Bilingual Data Module (ES / EN)
   Source: gears_of_war_1_firefight_rules.json, gears_of_war_2_3_expansion.json, sizes.md
   ========================================================================== */

const GOW_DATA = {
  factions: [
    { id: "cog", labelKey: "units.filterCog" },
    { id: "locust", labelKey: "units.filterLocust" },
    { id: "lambent", labelKey: "units.filterLambent" }
  ],
  ui: {
    es: {
      pageTitle: "Gears of War: Firefight, Wargame Táctico de Mesa 32mm",
      brandSub: "Firefight Wargame",
      nav: {
        rules: "Reglas",
        units: "Unidades",
        builder: "Escuadrón",
        scenarios: "Escenarios",
        scale: "Escala 32mm",
        glossary: "Glosario",
        companion: "Companion"
      },
      hero: {
        badgeSystem: "Grimdark Future: Firefight v3.6.0",
        badgeScale: "Escala Heroica 32mm",
        badgeExp: "Gears of War 1, 2 y 3",
        titleTop: "Gears of War",
        titleAccent: "Firefight",
        subtitle:
          "Escaramuzas 32mm en Sera para CGO, Horda Locust y Lambent.",
        ctaUnits: "Explorar Unidades",
        ctaBuilder: "Armar Escuadrón",
        ctaRules: "Ver Reglas Base",
        statUnits: "Unidades",
        statFactions: "Facciones",
        statScenarios: "Escenarios",
        statRules: "Reglas Especiales"
      },
      rules: {
        kicker: "MANUAL TÁCTICO DE CAMPO",
        title: "Reglas Base y Mecánicas",
        subtitle:
          "Sistema ágil de activaciones alternas basado en Grimdark Future: Firefight (v3.6.0). Rápido de aprender, letal en cobertura y diseñado para partidas de 45 minutos.",
        prepTitle: "Preparación de la Mesa",
        prepLabels: {
          board: "Tablero",
          terrain: "Escenografía",
          objectives: "Objetivos",
          duration: "Duración"
        },
        actionsTitle: "Acciones por Activación",
        actionsSub: "Cada unidad elige 1 acción al activarse.",
        canShoot: "Dispara",
        noShoot: "Sin disparo",
        meleeTag: "Cuerpo a cuerpo",
        mechanicsTitle: "Mecánicas Fundamentales",
        multiplayerTitle: "Modos Multijugador y Horda",
        mpTabs: {
          twoVsTwo: "2 vs 2",
          ffa: "Todos contra Todos (3-4)",
          horde: "Horda Cooperativa (IA)"
        }
      },
      units: {
        kicker: "ARCHIVOS DE INTELIGENCIA DE SERA",
        title: "Facciones y Unidades",
        subtitle:
          "Consulta las tarjetas tácticas completas de las 33 unidades de Gears of War 1, 2 y 3. Haz clic en cualquier regla especial para ver su efecto o añade unidades directamente a tu escuadrón.",
        filterAll: "Todas",
        filterCog: "Fuerzas CGO",
        filterLocust: "Horda Locust",
        filterLambent: "Lambent",
        eraAll: "Todas las Eras",
        eraGow1: "Gears of War 1",
        eraGow2: "Gears of War 2",
        eraGow3: "Gears of War 3",
        searchPlaceholder: "Buscar unidad, arma o regla (ej. Lancer, Sniper, Boomer)...",
        sortPointsAsc: "Puntos: Menor a Mayor",
        sortPointsDesc: "Puntos: Mayor a Menor",
        sortName: "Nombre (A-Z)",
        showing: "Mostrando",
        of: "de",
        unitWord: "unidades",
        noResults: "No se encontraron unidades con esos filtros.",
        resetFilters: "Limpiar filtros",
        statQua: "CAL",
        statDef: "DEF",
        statTough: "RES",
        weaponHeader: "Arma",
        rangeHeader: "Alc.",
        attacksHeader: "Atq.",
        rulesHeader: "Reglas",
        specialRulesLabel: "Reglas Especiales",
        baseLabel: "Peana",
        heightLabel: "Altura",
        addToSquad: "+ Añadir al Escuadrón",
        addedFeedback: "Añadido",
        eraBadgeGow1: "GoW 1",
        eraBadgeGow2: "GoW 2",
        eraBadgeGow3: "GoW 3"
      },
      builder: {
        kicker: "CENTRO DE MANDO TÁCTICO",
        title: "Constructor de Escuadrón",
        subtitle:
          "Arma tu lista de ejército en el navegador sin registro ni servidor. Controla tus puntos, copia tu lista en texto o imprime tus tarjetas listas para la mesa.",
        factionLabel: "Facción",
        limitLabel: "Límite de Puntos",
        customLimit: "Personalizado",
        availableTitle: "Unidades Disponibles",
        rosterTitle: "Tu Escuadrón Actual",
        emptyRoster:
          "Tu escuadrón está vacío. Añade unidades desde la izquierda, desde el catálogo o carga un escenario oficial.",
        totalPoints: "Total de Puntos",
        overBudget: "¡Excede el límite de puntos!",
        withinBudget: "Lista válida",
        copyBtn: "Copiar Lista",
        copiedBtn: "¡Copiado!",
        printBtn: "Imprimir Tarjetas",
        clearBtn: "Vaciar",
        openCompanion: "Jugar en Companion",
        unitsCount: "miniaturas"
      },
      scenarios: {
        kicker: "OPERACIONES Y ESCENARIOS OFICIALES",
        title: "Listas Predefinidas",
        subtitle:
          "5 enfrentamientos balanceados listos para jugar, desde escaramuzas clásicas de 300 pts hasta cacerías contra el Corpser o batallas a tres bandos.",
        loadInBuilder: "Cargar en Constructor",
        loadedToast: "Escenario cargado en el Constructor de Escuadrón",
        totalPts: "pts"
      },
      scale: {
        kicker: "GUÍA DE MODELISMO E IMPRESIÓN 3D",
        title: "Escala Heroica 32mm y Peanas",
        subtitle:
          "Referencia oficial de diámetros de peana (base) y alturas de miniatura para imprimir, escalar o adaptar tus figuras al tablero.",
        visualTitle: "Comparativa Proporcional de Peanas",
        colType: "Tipo de Unidad (Ejemplos)",
        colBase: "Ancho de Base (Peana)",
        colHeight: "Alto de la Figura"
      },
      glossary: {
        kicker: "REFERENCIA RÁPIDA DE COMBATE",
        title: "Glosario de Reglas Especiales",
        subtitle:
          "Todas las 24 reglas especiales de Gears of War 1, 2 y 3 en un solo lugar.",
        searchPlaceholder: "Filtrar regla especial (ej. Blast, AP, Ambush, Mutate)...",
        filterAll: "Todas (24)",
        filterGow1: "GoW 1 (20)",
        filterGow2: "GoW 2 (3)",
        filterGow3: "GoW 3 (1)",
        noResults: "No hay reglas que coincidan con tu búsqueda."
      },
      footer: {
        disclaimer:
          "Proyecto comunitario sin fines de lucro basado en Grimdark Future: Firefight (v3.6.0) y el universo de Gears of War. Alojado de forma 100% estática en GitHub Pages.",
        downloadsTitle: "Archivos Fuente del Proyecto",
        fileBase: "Reglas Base GoW 1 (JSON)",
        fileExp: "Expansión GoW 2 y 3 (JSON)",
        fileSizes: "Guía de Tamaños (MD)",
        metaTabletop: "Listo para mesa",
        metaStatic: "Sin backend",
        metaLang: "Bilingüe ES y EN"
      },
      modal: {
        close: "Cerrar",
        ruleBadgeBase: "Regla Base",
        ruleBadgeExp: "Regla de Expansión"
      }
    },
    en: {
      pageTitle: "Gears of War: Firefight, 32mm Tactical Tabletop Wargame",
      brandSub: "Firefight Wargame",
      nav: {
        rules: "Rules",
        units: "Units",
        builder: "Squad Builder",
        scenarios: "Scenarios",
        scale: "32mm Scale",
        glossary: "Glossary",
        companion: "Companion"
      },
      hero: {
        badgeSystem: "Grimdark Future: Firefight v3.6.0",
        badgeScale: "32mm Heroic Scale",
        badgeExp: "Gears of War 1, 2 & 3",
        titleTop: "Gears of War",
        titleAccent: "Firefight",
        subtitle:
          "32mm skirmishes on Sera for COG, Locust Horde, and Lambent.",
        ctaUnits: "Explore Units",
        ctaBuilder: "Build Your Squad",
        ctaRules: "Read Core Rules",
        statUnits: "Units",
        statFactions: "Factions",
        statScenarios: "Scenarios",
        statRules: "Special Rules"
      },
      rules: {
        kicker: "TACTICAL FIELD MANUAL",
        title: "Core Rules & Mechanics",
        subtitle:
          "Fast-paced alternating activation skirmish system powered by Grimdark Future: Firefight (v3.6.0). Easy to learn, brutal in cover, built for 45-minute battles.",
        prepTitle: "Battlefield Setup",
        prepLabels: {
          board: "Board Size",
          terrain: "Terrain",
          objectives: "Objectives",
          duration: "Duration"
        },
        actionsTitle: "Activation Actions",
        actionsSub: "Each unit chooses 1 action when activated.",
        canShoot: "Can Shoot",
        noShoot: "No Shooting",
        meleeTag: "Melee Combat",
        mechanicsTitle: "Core Mechanics",
        multiplayerTitle: "Multiplayer & Horde Modes",
        mpTabs: {
          twoVsTwo: "2 vs 2",
          ffa: "Free-for-All (3-4P)",
          horde: "Co-op Horde (AI)"
        }
      },
      units: {
        kicker: "SERA TACTICAL INTELLIGENCE",
        title: "Factions & Unit Roster",
        subtitle:
          "Browse complete tactical datacards for all 33 units across Gears of War 1, 2, and 3. Click any special rule to inspect its effect, or add units directly to your squad.",
        filterAll: "All Factions",
        filterCog: "COG",
        filterLocust: "Locust Horde",
        filterLambent: "Lambent",
        eraAll: "All Eras",
        eraGow1: "Gears of War 1",
        eraGow2: "Gears of War 2",
        eraGow3: "Gears of War 3",
        searchPlaceholder: "Search unit, weapon, or rule (e.g. Lancer, Sniper, Boomer)...",
        sortPointsAsc: "Points: Low to High",
        sortPointsDesc: "Points: High to Low",
        sortName: "Name (A-Z)",
        showing: "Showing",
        of: "of",
        unitWord: "units",
        noResults: "No units match your current filters.",
        resetFilters: "Reset filters",
        statQua: "QUA",
        statDef: "DEF",
        statTough: "TGH",
        weaponHeader: "Weapon",
        rangeHeader: "Rng",
        attacksHeader: "Atk",
        rulesHeader: "Special",
        specialRulesLabel: "Special Rules",
        baseLabel: "Base",
        heightLabel: "Height",
        addToSquad: "+ Add to Squad",
        addedFeedback: "Added",
        eraBadgeGow1: "GoW 1",
        eraBadgeGow2: "GoW 2",
        eraBadgeGow3: "GoW 3"
      },
      builder: {
        kicker: "TACTICAL COMMAND CENTER",
        title: "Squad Builder",
        subtitle:
          "Build your army list right in the browser — no login, no backend. Track points in real time, copy a clean text roster, or print tabletop-ready datacards.",
        factionLabel: "Faction",
        limitLabel: "Points Limit",
        customLimit: "Custom",
        availableTitle: "Available Units",
        rosterTitle: "Your Active Squad",
        emptyRoster:
          "Your squad is empty. Add units from the left panel, the unit roster, or load an official scenario list.",
        totalPoints: "Total Points",
        overBudget: "Exceeds points limit!",
        withinBudget: "Valid roster",
        copyBtn: "Copy List",
        copiedBtn: "Copied!",
        printBtn: "Print Datacards",
        clearBtn: "Clear",
        openCompanion: "Launch Companion",
        unitsCount: "models"
      },
      scenarios: {
        kicker: "OFFICIAL OPERATIONS & SCENARIOS",
        title: "Ready-to-Play Lists",
        subtitle:
          "5 balanced encounters ready for the table — from classic 300pt firefights to giant Corpser boss hunts and 3-way Lambent outbreaks.",
        loadInBuilder: "Load in Squad Builder",
        loadedToast: "Scenario force loaded into Squad Builder",
        totalPts: "pts"
      },
      scale: {
        kicker: "HOBBY & 3D PRINTING GUIDE",
        title: "32mm Heroic Scale & Base Sizes",
        subtitle:
          "Official miniature base diameter and figure height reference for 3D printing, scaling, or rebasing your models for the battlefield.",
        visualTitle: "Proportional Base Diameter Comparison",
        colType: "Unit Type (Examples)",
        colBase: "Base Width (Diameter)",
        colHeight: "Miniature Height"
      },
      glossary: {
        kicker: "COMBAT QUICK REFERENCE",
        title: "Special Rules Glossary",
        subtitle:
          "All 24 special rules across Gears of War 1, 2, and 3 in one searchable index.",
        searchPlaceholder: "Filter special rule (e.g. Blast, AP, Ambush, Mutate)...",
        filterAll: "All (24)",
        filterGow1: "GoW 1 (20)",
        filterGow2: "GoW 2 (3)",
        filterGow3: "GoW 3 (1)",
        noResults: "No special rules match your search."
      },
      footer: {
        disclaimer:
          "Non-profit fan wargame adaptation powered by Grimdark Future: Firefight (v3.6.0) set in the Gears of War universe. Hosted 100% statically on GitHub Pages.",
        downloadsTitle: "Project Source Files",
        fileBase: "GoW 1 Base Rules (JSON)",
        fileExp: "GoW 2 & 3 Expansion (JSON)",
        fileSizes: "Scale & Base Sizes (MD)",
        metaTabletop: "Tabletop Ready",
        metaStatic: "Zero Backend",
        metaLang: "Bilingual ES & EN"
      },
      modal: {
        close: "Close",
        ruleBadgeBase: "Base Rule",
        ruleBadgeExp: "Expansion Rule"
      }
    }
  },

  rules: {
    preparation: [
      {
        key: "board",
        icon: "grid",
        es: "22\" x 30\" (escaramuzas) o 36\" x 36\" (3-4 jugadores / jefes)",
        en: "22\" x 30\" (skirmishes) or 36\" x 36\" (3-4 players / boss battles)"
      },
      {
        key: "terrain",
        icon: "shield",
        es: "Muros bajos de cobertura (20-25mm alto) y ruinas bloqueantes",
        en: "Low cover walls (20-25mm tall) and line-of-sight blocking ruins"
      },
      {
        key: "objectives",
        icon: "target",
        es: "3 a 5 marcadores colocados en el centro de la mesa",
        en: "3 to 5 objective markers placed across the center of the board"
      },
      {
        key: "duration",
        icon: "clock",
        es: "4 rondas completas",
        en: "4 full battle rounds"
      }
    ],
    actions: [
      {
        id: "hold",
        move: "0\"",
        shoots: true,
        melee: false,
        name: { es: "Mantener posición (Hold)", en: "Hold Position" },
        desc: {
          es: "No se mueve y dispara con todas sus armas.",
          en: "Does not move and shoots with all equipped weapons."
        }
      },
      {
        id: "advance",
        move: "6\"",
        shoots: true,
        melee: false,
        name: { es: "Avanzar (Advance)", en: "Advance" },
        desc: {
          es: "Mueve hasta 6\" y luego puede disparar.",
          en: "Moves up to 6\" and may then shoot."
        }
      },
      {
        id: "rush",
        move: "12\"",
        shoots: false,
        melee: false,
        name: { es: "Correr (Rush)", en: "Rush" },
        desc: {
          es: "Mueve el doble de distancia; no puede disparar ni cargar.",
          en: "Moves double distance (up to 12\"); cannot shoot or charge."
        }
      },
      {
        id: "charge",
        move: "12\"",
        shoots: false,
        melee: true,
        name: { es: "Cargar (Charge)", en: "Charge" },
        desc: {
          es: "Mueve hasta chocar base con base contra un enemigo para pelear cuerpo a cuerpo.",
          en: "Moves up to 12\" into base-to-base contact with an enemy to fight in melee."
        }
      }
    ],
    mechanics: [
      {
        title: { es: "Tirada de Dados (D6)", en: "Dice Rolls (D6)" },
        desc: {
          es: "Dados de 6 caras (D6). Igualar o superar el valor de Calidad o Defensa es éxito. Un 6 siempre acierta; un 1 siempre falla.",
          en: "Six-sided dice (D6). Rolling equal to or higher than Quality or Defense succeeds. A natural 6 always succeeds; a 1 always fails."
        }
      },
      {
        title: { es: "Activación Alterna", en: "Alternating Activations" },
        desc: {
          es: "Un jugador activa una unidad completa, luego el rival activa una, y así sucesivamente hasta agotar todas las unidades de la ronda.",
          en: "One player activates a single unit, then the opponent activates one, alternating back and forth until all units have acted."
        }
      },
      {
        title: { es: "Cobertura Táctica (+1 DEF)", en: "Tactical Cover (+1 DEF)" },
        desc: {
          es: "+1 a las tiradas de Defensa contra disparos si la unidad está detrás de un muro bajo o dentro de ruinas.",
          en: "+1 to Defense rolls against ranged attacks when the unit is positioned behind a low wall or inside ruins."
        }
      },
      {
        title: { es: "Moral y Aturdido (Shaken)", en: "Morale & Shaken" },
        desc: {
          es: "Si una unidad pierde la mitad de sus miembros o pierde cuerpo a cuerpo, chequea Calidad. Si falla queda Aturdida (Shaken): no captura objetivos y debe gastar su siguiente activación entera en recuperarse.",
          en: "When a unit loses half its models or loses melee, take a Quality test. On a fail it becomes Shaken: it cannot hold objectives and must spend its entire next activation recovering."
        }
      },
      {
        title: { es: "Control de Objetivos (3\")", en: "Objective Control (3\")" },
        desc: {
          es: "Controlas un marcador si tienes una unidad (no aturdida) a 3\" o menos sin enemigos a esa distancia al final de la ronda 4.",
          en: "You control a marker if you have a non-Shaken unit within 3\" of it with no enemy models within 3\" at the end of round 4."
        }
      }
    ],
    multiplayer: {
      twoVsTwo: {
        title: { es: "Equipos 2 vs 2", en: "2 vs 2 Team Skirmish" },
        desc: {
          es: "Cada equipo divide sus puntos entre 2 jugadores y alternan activaciones (Equipo A J1 → Equipo B J1 → Equipo A J2 → Equipo B J2).",
          en: "Each team splits its points budget between 2 players and alternates activations (Team A P1 → Team B P1 → Team A P2 → Team B P2)."
        }
      },
      ffa: {
        title: { es: "Todos contra Todos (3-4 Jugadores)", en: "Free-for-All (3-4 Players)" },
        desc: {
          es: "Cada jugador lleva 150-200 pts y despliega en una esquina. Al inicio de cada ronda tiran D6 para definir el orden de activación.",
          en: "Each player brings 150-200 pts and deploys in a table corner. At the start of each round, roll a D6 to determine activation order."
        }
      },
      horde: {
        title: { es: "Modo Horda Cooperativo (IA Locust)", en: "Co-op Horde Mode (Locust AI)" },
        desc: {
          es: "3 o 4 jugadores llevan 1 héroe cada uno. Los Locust actúan por IA: si tienen línea de visión y alcance disparan al más cercano; si no, corren hacia el héroe u objetivo más cercano.",
          en: "3 or 4 players command 1 hero each. Locust units run on AI: if they have line of sight and range they shoot the nearest target; otherwise they rush toward the closest hero or objective."
        }
      }
    }
  },

  glossary: [
    {
      key: "Ambush",
      era: "gow1",
      es: "Puede desplegarse en cualquier punto a más de 9\" de enemigos después del turno 1 (simula agujeros de emergencia Locust).",
      en: "May deploy anywhere over 9\" away from enemies after round 1 (simulates Locust Emergence Holes)."
    },
    {
      key: "AP(X)",
      era: "gow1",
      es: "Perforación de armadura: resta X a la tirada de Defensa del objetivo.",
      en: "Armor Piercing: subtracts X from the target's Defense rolls."
    },
    {
      key: "Blast(X)",
      era: "gow1",
      es: "Explosivo: multiplica los impactos por X (hasta el número de miniaturas en la unidad objetivo) e ignora cobertura.",
      en: "Explosive: multiplies hits by X (up to the number of models in the target unit) and ignores cover."
    },
    {
      key: "Deadly(X)",
      era: "gow1",
      es: "Letal: cada herida no salvada se multiplica por X (ideal contra unidades con Tough).",
      en: "Lethal: each unsaved wound is multiplied by X (ideal against high-Tough targets)."
    },
    {
      key: "Fast",
      era: "gow1",
      es: "Rápido: mueve 8\" al Avanzar y 16\" al Correr o Cargar.",
      en: "Moves 8\" when using Advance and 16\" when using Rush or Charge."
    },
    {
      key: "Fear(X)",
      era: "gow1",
      es: "Miedo: cuenta como haber hecho +X heridas adicionales al calcular quién ganó el combate cuerpo a cuerpo.",
      en: "Counts as having dealt +X extra wounds when determining who won a melee combat."
    },
    {
      key: "Fearless",
      era: "gow1",
      es: "Sin miedo: puede repetir tiradas de moral fallidas.",
      en: "May re-roll failed morale tests."
    },
    {
      key: "Flying",
      era: "gow1",
      es: "Volador: ignora terreno difícil y obstáculos al moverse.",
      en: "Ignores difficult terrain and obstacles while moving."
    },
    {
      key: "Furious",
      era: "gow1",
      es: "Furioso: recibe +1 ataque en cuerpo a cuerpo cuando realiza una acción de Carga.",
      en: "Gains +1 melee attack when performing a Charge action."
    },
    {
      key: "Hero",
      era: "gow1",
      es: "Héroe: las unidades amigas a 12\" o menos pueden usar el valor de Calidad de este personaje para chequeos de moral.",
      en: "Friendly units within 12\" may use this character's Quality value for morale tests."
    },
    {
      key: "Impact(X)",
      era: "gow1",
      es: "Impacto: causa X impactos automáticos al chocar en una acción de Carga.",
      en: "Deals X automatic hits upon making contact during a Charge action."
    },
    {
      key: "Limited",
      era: "gow1",
      es: "Limitado: el arma solo puede usarse una vez por partida (ej. granadas o Martillo del Alba).",
      en: "This weapon may only be used once per game (e.g. grenades or Hammer of Dawn)."
    },
    {
      key: "Regeneration",
      era: "gow1",
      es: "Regeneración: al recibir una herida, tira un dado extra; con 5+ ignora ese daño.",
      en: "Whenever taking a wound, roll an extra die; on a 5+ that wound is ignored."
    },
    {
      key: "Relentless",
      era: "gow1",
      es: "Implacable: obtiene +1 ataque adicional cuando dispara usando la acción Mantener posición (Hold).",
      en: "Gains +1 extra attack when shooting as part of a Hold action."
    },
    {
      key: "Rending",
      era: "gow1",
      es: "Desgarrador: los resultados de 6 al impactar obtienen AP(4) automático e ignoran Regeneración.",
      en: "Unmodified hit rolls of 6 automatically gain AP(4) and ignore Regeneration."
    },
    {
      key: "Scout",
      era: "gow1",
      es: "Explorador: tras desplegar todos, puede moverse 12\" gratis antes de empezar la ronda 1.",
      en: "After all units deploy, may make a free 12\" move before round 1 begins."
    },
    {
      key: "Slow",
      era: "gow1",
      es: "Lento: solo mueve 4\" al Avanzar y 8\" al Correr o Cargar.",
      en: "Moves only 4\" when Advancing and 8\" when Rushing or Charging."
    },
    {
      key: "Sniper",
      era: "gow1",
      es: "Francotirador: dispara a Calidad 2+, ignora cobertura y el atacante elige exactamente qué miniatura del grupo recibe el tiro.",
      en: "Shoots at Quality 2+, ignores cover, and the attacker chooses which exact model in the unit takes the hit."
    },
    {
      key: "Stealth",
      era: "gow1",
      es: "Sigilo: los enemigos sufren -1 para impactarle con disparos realizados a más de 12\" de distancia.",
      en: "Enemies suffer -1 to hit when shooting at this unit from over 12\" away."
    },
    {
      key: "Tough(X)",
      era: "gow1",
      es: "Resistencia: necesita recibir X heridas acumuladas para ser eliminado de la mesa.",
      en: "Must accumulate X wounds before being removed from the table."
    },
    {
      key: "Caster(X)",
      era: "gow2",
      es: "Místico / Sacerdote: puede lanzar bendiciones o gritos de guerra (como curar heridas o potenciar aliados cercanos) al inicio de su activación.",
      en: "Mystic / Priest: may cast blessings or war cries (such as healing wounds or buffing nearby allies) at the start of its activation."
    },
    {
      key: "Self-Destruct(X)",
      era: "gow2",
      es: "Autodestrucción: al cargar y chocar con un enemigo (o al morir en cuerpo a cuerpo), la unidad explota causando un impacto con Blast(X) y se retira de la mesa.",
      en: "Upon charging into an enemy (or dying in melee), the unit detonates dealing a Blast(X) hit and is removed from play."
    },
    {
      key: "Shield_Wall",
      era: "gow2",
      es: "Muro de Escudo: otorga +1 adicional a la Defensa contra ataques frontales y bloquea línea de visión a aliados detrás.",
      en: "Grants an additional +1 Defense against frontal attacks and blocks line of sight to friendly models behind it."
    },
    {
      key: "Mutate",
      era: "gow3",
      es: "Mutación Lambent: al perder su última herida, tira un dado; con 4+ explota causando 1 impacto con AP(2) a todas las unidades a 3\".",
      en: "Lambent Mutation: when losing its final wound, roll a die; on a 4+ it explodes dealing 1 AP(2) hit to every unit within 3\"."
    }
  ],

  units: [
    // ================= COG — BASE (GoW 1) =================
    {
      id: "cgo_marcus_fenix",
      image: "assets/units/cgo_marcus_fenix.webp",
      faction: "cog",
      era: "gow1",
      points: 115,
      name: { es: "Marcus Fenix", en: "Marcus Fenix" },
      role: { es: "Héroe / Líder de Escuadrón", en: "Hero / Squad Leader" },
      stats: { quality: "3+", defense: "3+", tough: 3 },
      weapons: [
        { name: { es: "Rifle Lancer", en: "Lancer Assault Rifle" }, range: "24\"", attacks: 2, rules: ["AP(1)"] },
        { name: { es: "Motosierra Lancer", en: "Lancer Chainsaw Bayonet" }, range: "Melee", attacks: 2, rules: ["AP(2)"] }
      ],
      specialRules: ["Hero", "Fearless"],
      mini: { height_mm: "32-35", base_mm: 32 }
    },
    {
      id: "cgo_dominic_santiago",
      image: "assets/units/cgo_dominic_santiago.webp",
      faction: "cog",
      era: "gow1",
      points: 95,
      name: { es: "Dominic Santiago", en: "Dominic Santiago" },
      role: { es: "Héroe / Especialista de Asalto", en: "Hero / Assault Specialist" },
      stats: { quality: "4+", defense: "3+", tough: 3 },
      weapons: [
        { name: { es: "Escopeta Gnasher", en: "Gnasher Shotgun" }, range: "12\"", attacks: 3, rules: ["AP(1)"] },
        { name: { es: "Cuchillo de Combate", en: "Combat Knife" }, range: "Melee", attacks: 2, rules: [] }
      ],
      specialRules: ["Fast"],
      mini: { height_mm: "32-35", base_mm: 32 }
    },
    {
      id: "cgo_augustus_cole",
      image: "assets/units/cgo_augustus_cole.webp",
      faction: "cog",
      era: "gow1",
      points: 100,
      name: { es: "Augustus 'Cole Train' Cole", en: "Augustus 'Cole Train' Cole" },
      role: { es: "Héroe / Choque y Supresión", en: "Hero / Shock & Suppression" },
      stats: { quality: "4+", defense: "3+", tough: 3 },
      weapons: [
        { name: { es: "Escopeta Gnasher", en: "Gnasher Shotgun" }, range: "12\"", attacks: 3, rules: ["AP(1)"] },
        { name: { es: "Placaje de Thrashball", en: "Thrashball Tackle" }, range: "Melee", attacks: 3, rules: ["Impact(2)"] }
      ],
      specialRules: ["Fearless", "Furious"],
      mini: { height_mm: "34-36", base_mm: 32 }
    },
    {
      id: "cgo_damon_baird",
      image: "assets/units/cgo_damon_baird.webp",
      faction: "cog",
      era: "gow1",
      points: 95,
      name: { es: "Damon Baird", en: "Damon Baird" },
      role: { es: "Héroe / Ingeniero Táctico", en: "Hero / Tactical Engineer" },
      stats: { quality: "4+", defense: "3+", tough: 3 },
      weapons: [
        { name: { es: "Rifle Lancer", en: "Lancer Assault Rifle" }, range: "24\"", attacks: 2, rules: [] },
        { name: { es: "Pistola Boltok", en: "Boltok Pistol" }, range: "12\"", attacks: 1, rules: ["AP(2)"] },
        { name: { es: "Motosierra Lancer", en: "Lancer Chainsaw" }, range: "Melee", attacks: 1, rules: ["AP(1)"] }
      ],
      specialRules: ["Relentless", "Scout"],
      mini: { height_mm: "32-35", base_mm: 32 }
    },
    {
      id: "cgo_anthony_carmine",
      image: "assets/units/cgo_anthony_carmine.webp",
      faction: "cog",
      era: "gow1",
      points: 30,
      name: { es: "Gear Estándar / Anthony Carmine", en: "Standard Gear / Anthony Carmine" },
      role: { es: "Infantería de Línea", en: "Line Infantry" },
      stats: { quality: "4+", defense: "4+", tough: 1 },
      weapons: [
        { name: { es: "Rifle Lancer", en: "Lancer Assault Rifle" }, range: "24\"", attacks: 2, rules: [] },
        { name: { es: "Motosierra Lancer", en: "Lancer Chainsaw" }, range: "Melee", attacks: 1, rules: ["AP(1)"] }
      ],
      specialRules: [],
      mini: { height_mm: "32-35", base_mm: 32 }
    },
    {
      id: "cgo_gear_francotirador",
      image: "assets/units/cgo_gear_francotirador.webp",
      faction: "cog",
      era: "gow1",
      points: 45,
      name: { es: "Gear Francotirador", en: "COG Gear Sniper" },
      role: { es: "Apoyo a Larga Distancia", en: "Long-Range Support" },
      stats: { quality: "4+", defense: "4+", tough: 1 },
      weapons: [
        { name: { es: "Rifle de Francotirador Longshot", en: "Longshot Sniper Rifle" }, range: "36\"", attacks: 1, rules: ["AP(2)", "Sniper"] },
        { name: { es: "Pistola Snub", en: "Snub Pistol" }, range: "12\"", attacks: 1, rules: [] }
      ],
      specialRules: ["Stealth"],
      mini: { height_mm: "32-35", base_mm: 32 }
    },
    {
      id: "cgo_gear_granadero",
      image: "assets/units/cgo_gear_granadero.webp",
      faction: "cog",
      era: "gow1",
      points: 40,
      name: { es: "Gear Granadero / Demoliciones", en: "COG Gear Grenadier / Demo" },
      role: { es: "Asalto y Control de Área", en: "Assault & Area Denial" },
      stats: { quality: "4+", defense: "4+", tough: 1 },
      weapons: [
        { name: { es: "Escopeta Gnasher", en: "Gnasher Shotgun" }, range: "12\"", attacks: 2, rules: ["AP(1)"] },
        { name: { es: "Granada de Fragmentación Bolo", en: "Bolo Frag Grenade" }, range: "6\"", attacks: 1, rules: ["Blast(3)", "Limited"] }
      ],
      specialRules: [],
      mini: { height_mm: "32-35", base_mm: 32 }
    },
    {
      id: "cgo_martillo_alba",
      image: "assets/units/cgo_martillo_alba.webp",
      faction: "cog",
      era: "gow1",
      points: 65,
      name: { es: "Operador del Martillo del Alba", en: "Hammer of Dawn Operator" },
      role: { es: "Artillería Orbital (Antimonstruos)", en: "Orbital Artillery (Anti-Monster)" },
      stats: { quality: "4+", defense: "4+", tough: 1 },
      weapons: [
        { name: { es: "Designador Martillo del Alba", en: "Hammer of Dawn Targeting Laser" }, range: "36\"", attacks: 1, rules: ["Blast(3)", "AP(4)", "Deadly(3)", "Limited"] },
        { name: { es: "Pistola Snub", en: "Snub Pistol" }, range: "12\"", attacks: 2, rules: [] }
      ],
      specialRules: [],
      mini: { height_mm: "32-35", base_mm: 32 }
    },

    // ================= COG — EXPANSION (GoW 2 & 3) =================
    {
      id: "cgo_clayton_carmine",
      image: "assets/units/cgo_clayton_carmine.webp",
      faction: "cog",
      era: "gow3",
      points: 110,
      name: { es: "Clayton Carmine ('Grub Killer')", en: "Clayton Carmine ('Grub Killer')" },
      role: { es: "Héroe / Infantería Pesada", en: "Hero / Heavy Infantry" },
      stats: { quality: "3+", defense: "2+", tough: 3 },
      weapons: [
        { name: { es: "Ametralladora Mulcher", en: "Mulcher Rotary Cannon" }, range: "24\"", attacks: 4, rules: ["AP(1)", "Relentless"] },
        { name: { es: "Golpe de Culata Pesada", en: "Heavy Buttstock Smash" }, range: "Melee", attacks: 2, rules: ["AP(1)"] }
      ],
      specialRules: ["Fearless", "Slow"],
      mini: { height_mm: "35-38", base_mm: 32 }
    },
    {
      id: "cgo_tai_kaliso",
      image: "assets/units/cgo_tai_kaliso.webp",
      faction: "cog",
      era: "gow2",
      points: 105,
      name: { es: "Tai Kaliso", en: "Tai Kaliso" },
      role: { es: "Héroe / Maestro Cuerpo a Cuerpo", en: "Hero / Melee Master" },
      stats: { quality: "3+", defense: "3+", tough: 3 },
      weapons: [
        { name: { es: "Escopeta Recortada", en: "Sawed-Off Shotgun" }, range: "8\"", attacks: 4, rules: ["AP(2)"] },
        { name: { es: "Motosierra Lancer / Cuchillo", en: "Lancer Chainsaw / Knife" }, range: "Melee", attacks: 3, rules: ["AP(2)", "Rending"] }
      ],
      specialRules: ["Fearless", "Furious", "Fast"],
      mini: { height_mm: "34-36", base_mm: 32 }
    },
    {
      id: "cgo_samantha_byrne",
      image: "assets/units/cgo_samantha_byrne.webp",
      faction: "cog",
      era: "gow3",
      points: 85,
      name: { es: "Samantha Byrne", en: "Samantha Byrne" },
      role: { es: "Héroe / Exploradora de Flanco", en: "Hero / Flank Scout" },
      stats: { quality: "4+", defense: "4+", tough: 3 },
      weapons: [
        { name: { es: "Rifle Retro Lancer", en: "Retro Lancer" }, range: "18\"", attacks: 3, rules: [] },
        { name: { es: "Bayoneta Retro (Carga)", en: "Retro Bayonet Charge" }, range: "Melee", attacks: 2, rules: ["AP(2)", "Impact(2)"] }
      ],
      specialRules: ["Scout", "Stealth", "Fast"],
      mini: { height_mm: "31-33", base_mm: 32 }
    },
    {
      id: "cgo_onyx_guard",
      image: "assets/units/cgo_onyx_guard.webp",
      faction: "cog",
      era: "gow3",
      points: 55,
      name: { es: "Guardia Ónice (Onyx Guard)", en: "Onyx Guard" },
      role: { es: "Élite de la CGO", en: "COG Elite Troopers" },
      stats: { quality: "3+", defense: "3+", tough: 1 },
      weapons: [
        { name: { es: "Rifle Lancer de Élite", en: "Elite Lancer Rifle" }, range: "24\"", attacks: 2, rules: ["AP(1)"] },
        { name: { es: "Granada Incendiaria", en: "Incendiary Grenade" }, range: "6\"", attacks: 1, rules: ["Blast(3)", "Limited"] },
        { name: { es: "Motosierra Lancer", en: "Lancer Chainsaw" }, range: "Melee", attacks: 1, rules: ["AP(1)"] }
      ],
      specialRules: ["Fearless"],
      mini: { height_mm: "33-35", base_mm: 32 }
    },
    {
      id: "cgo_gear_lanzallamas",
      image: "assets/units/cgo_gear_lanzallamas.webp",
      faction: "cog",
      era: "gow2",
      points: 45,
      name: { es: "Gear Especialista Scorcher", en: "COG Scorcher Specialist" },
      role: { es: "Limpieza de Coberturas", en: "Cover Clearing Specialist" },
      stats: { quality: "4+", defense: "4+", tough: 1 },
      weapons: [
        { name: { es: "Lanzallamas Scorcher", en: "Scorcher Flamethrower" }, range: "12\"", attacks: 3, rules: ["Blast(3)", "Rending"] },
        { name: { es: "Golpe de Tanque", en: "Fuel Tank Bash" }, range: "Melee", attacks: 1, rules: [] }
      ],
      specialRules: [],
      mini: { height_mm: "32-35", base_mm: 32 }
    },

    // ================= LOCUST — BASE (GoW 1) =================
    {
      id: "locust_general_raam",
      image: "assets/units/locust_general_raam.webp",
      faction: "locust",
      era: "gow1",
      points: 230,
      name: { es: "General RAAM", en: "General RAAM" },
      role: { es: "Comandante Supremo / Jefe", en: "Supreme Commander / Boss" },
      stats: { quality: "2+", defense: "2+", tough: 6 },
      weapons: [
        { name: { es: "Ametralladora Pesada Troika (Portátil)", en: "Handheld Troika Heavy MG" }, range: "30\"", attacks: 4, rules: ["AP(1)", "Relentless"] },
        { name: { es: "Espada Dentada de Kryll", en: "Serrated Kryll Sword" }, range: "Melee", attacks: 4, rules: ["AP(2)", "Deadly(3)"] }
      ],
      specialRules: ["Hero", "Fearless", "Regeneration", "Stealth"],
      mini: { height_mm: "42-48", base_mm: 40 }
    },
    {
      id: "locust_guardia_theron",
      image: "assets/units/locust_guardia_theron.webp",
      faction: "locust",
      era: "gow1",
      points: 110,
      name: { es: "Guardia Theron", en: "Theron Guard" },
      role: { es: "Élite Táctica", en: "Tactical Elite" },
      stats: { quality: "3+", defense: "3+", tough: 3 },
      weapons: [
        { name: { es: "Arco Explosivo (Torque Bow)", en: "Torque Bow" }, range: "30\"", attacks: 1, rules: ["AP(2)", "Deadly(3)"] },
        { name: { es: "Cuchillas Dobles", en: "Twin Blades" }, range: "Melee", attacks: 2, rules: ["AP(1)"] }
      ],
      specialRules: ["Hero", "Stealth"],
      mini: { height_mm: "35-40", base_mm: 40 }
    },
    {
      id: "locust_drone",
      image: "assets/units/locust_drone.webp",
      faction: "locust",
      era: "gow1",
      points: 30,
      name: { es: "Drone Locust", en: "Locust Drone" },
      role: { es: "Infantería Básica", en: "Core Infantry" },
      stats: { quality: "4+", defense: "4+", tough: 1 },
      weapons: [
        { name: { es: "Rifle Hammerburst", en: "Hammerburst Rifle" }, range: "24\"", attacks: 3, rules: [] },
        { name: { es: "Garras / Culatazo", en: "Claws / Rifle Butt" }, range: "Melee", attacks: 1, rules: [] }
      ],
      specialRules: [],
      mini: { height_mm: "32-35", base_mm: 32 }
    },
    {
      id: "locust_grenadier",
      image: "assets/units/locust_grenadier.webp",
      faction: "locust",
      era: "gow1",
      points: 40,
      name: { es: "Granadero Locust", en: "Locust Grenadier" },
      role: { es: "Asalto Cercano", en: "Close Assault" },
      stats: { quality: "4+", defense: "4+", tough: 1 },
      weapons: [
        { name: { es: "Escopeta Gnasher", en: "Gnasher Shotgun" }, range: "12\"", attacks: 3, rules: ["AP(1)"] },
        { name: { es: "Granada de Tinta / Fragmentación", en: "Ink / Frag Grenade" }, range: "6\"", attacks: 1, rules: ["Blast(3)", "Limited"] }
      ],
      specialRules: ["Furious"],
      mini: { height_mm: "32-35", base_mm: 32 }
    },
    {
      id: "locust_sniper",
      image: "assets/units/locust_sniper.webp",
      faction: "locust",
      era: "gow1",
      points: 45,
      name: { es: "Francotirador Locust", en: "Locust Sniper" },
      role: { es: "Apoyo a Larga Distancia", en: "Long-Range Support" },
      stats: { quality: "4+", defense: "4+", tough: 1 },
      weapons: [
        { name: { es: "Rifle Longshot", en: "Longshot Sniper Rifle" }, range: "36\"", attacks: 1, rules: ["AP(2)", "Sniper"] },
        { name: { es: "Pistola Boltok", en: "Boltok Pistol" }, range: "12\"", attacks: 1, rules: ["AP(1)"] }
      ],
      specialRules: ["Stealth"],
      mini: { height_mm: "32-35", base_mm: 32 }
    },
    {
      id: "locust_wretch",
      image: "assets/units/locust_wretch.webp",
      faction: "locust",
      era: "gow1",
      points: 25,
      name: { es: "Desgraciado (Wretch)", en: "Wretch" },
      role: { es: "Hostigador en Manada", en: "Pack Skirmisher" },
      stats: { quality: "5+", defense: "5+", tough: 1 },
      weapons: [
        { name: { es: "Garras Afiladas", en: "Razor Claws" }, range: "Melee", attacks: 3, rules: ["Rending"] }
      ],
      specialRules: ["Fast", "Scout"],
      mini: { height_mm: "20-25", base_mm: 25 }
    },
    {
      id: "locust_boomer",
      image: "assets/units/locust_boomer.webp",
      faction: "locust",
      era: "gow1",
      points: 95,
      name: { es: "Boomer", en: "Boomer" },
      role: { es: "Artillería Pesada", en: "Heavy Artillery" },
      stats: { quality: "4+", defense: "3+", tough: 3 },
      weapons: [
        { name: { es: "Lanzagranadas Boomshot", en: "Boomshot Grenade Launcher" }, range: "24\"", attacks: 1, rules: ["Blast(3)", "AP(1)"] },
        { name: { es: "Golpe Pesado", en: "Heavy Slam" }, range: "Melee", attacks: 2, rules: ["AP(1)"] }
      ],
      specialRules: ["Slow"],
      mini: { height_mm: "45-55", base_mm: 40 }
    },
    {
      id: "locust_berserker",
      image: "assets/units/locust_berserker.webp",
      faction: "locust",
      era: "gow1",
      points: 195,
      name: { es: "Berserker", en: "Berserker" },
      role: { es: "Monstruo Imparable", en: "Unstoppable Monster" },
      stats: { quality: "3+", defense: "2+", tough: 6 },
      weapons: [
        { name: { es: "Embestida Ciega", en: "Blind Charge" }, range: "Melee", attacks: 4, rules: ["AP(3)", "Deadly(3)"] }
      ],
      specialRules: ["Fearless", "Regeneration", "Fast"],
      mini: { height_mm: "65-85", base_mm: 60 }
    },
    {
      id: "locust_corpser",
      image: "assets/units/locust_corpser.webp",
      faction: "locust",
      era: "gow1",
      points: 320,
      name: { es: "Corpser (Jefe de Escenario)", en: "Corpser (Scenario Boss)" },
      role: { es: "Monstruo Gigante / Excavador", en: "Giant Monster / Burrower" },
      stats: { quality: "3+", defense: "2+", tough: 12 },
      weapons: [
        { name: { es: "Patas Arácnidas Blindadas", en: "Armored Arachnid Legs" }, range: "Melee", attacks: 6, rules: ["AP(3)", "Impact(3)"] }
      ],
      specialRules: ["Fear(2)", "Ambush", "Tough(12)"],
      mini: { height_mm: "90-110", base_mm: 100 }
    },
    {
      id: "locust_kryll_swarm",
      image: "assets/units/locust_kryll_swarm.webp",
      faction: "locust",
      era: "gow1",
      points: 60,
      name: { es: "Enjambre de Kryll", en: "Kryll Swarm" },
      role: { es: "Peligro Ambiental / Hostigador", en: "Environmental Hazard / Skirmisher" },
      stats: { quality: "5+", defense: "6+", tough: 3 },
      weapons: [
        { name: { es: "Mordiscos en Enjambre", en: "Swarming Bites" }, range: "Melee", attacks: 6, rules: ["Rending"] }
      ],
      specialRules: ["Flying", "Fast", "Stealth"],
      mini: { height_mm: "25-30", base_mm: 40 }
    },

    // ================= LOCUST — EXPANSION (GoW 2 & 3) =================
    {
      id: "locust_skorge",
      image: "assets/units/locust_skorge.webp",
      faction: "locust",
      era: "gow2",
      points: 215,
      name: { es: "Skorge (Sumo Sacerdote Kantus)", en: "Skorge (High Priest Kantus)" },
      role: { es: "Comandante / Asesino Ágil", en: "Commander / Agile Assassin" },
      stats: { quality: "3+", defense: "3+", tough: 6 },
      weapons: [
        { name: { es: "Pistolas Gorgon Duales", en: "Dual Gorgon Pistols" }, range: "18\"", attacks: 4, rules: ["AP(1)"] },
        { name: { es: "Bastón Doble Motosierra", en: "Dual Chainsaw Staff" }, range: "Melee", attacks: 5, rules: ["AP(3)", "Rending"] }
      ],
      specialRules: ["Hero", "Fast", "Fearless", "Caster(2)", "Stealth"],
      mini: { height_mm: "42-46", base_mm: 40 }
    },
    {
      id: "locust_kantus",
      image: "assets/units/locust_kantus.webp",
      faction: "locust",
      era: "gow2",
      points: 85,
      name: { es: "Monje Kantus", en: "Kantus Monk" },
      role: { es: "Soporte y Curación", en: "Support & Healing" },
      stats: { quality: "4+", defense: "4+", tough: 3 },
      weapons: [
        { name: { es: "Pistola Gorgon", en: "Gorgon Pistol" }, range: "18\"", attacks: 2, rules: ["AP(1)"] },
        { name: { es: "Granada de Tinta Tóxica", en: "Toxic Ink Grenade" }, range: "6\"", attacks: 1, rules: ["Blast(3)", "Limited"] }
      ],
      specialRules: ["Caster(1)", "Fast", "Regeneration"],
      mini: { height_mm: "36-40", base_mm: 32 }
    },
    {
      id: "locust_mauler",
      image: "assets/units/locust_mauler.webp",
      faction: "locust",
      era: "gow2",
      points: 120,
      name: { es: "Boomer Mauler (Escudo y Mangual)", en: "Mauler Boomer (Shield & Flail)" },
      role: { es: "Tanque de Vanguardia", en: "Vanguard Tank" },
      stats: { quality: "4+", defense: "2+", tough: 3 },
      weapons: [
        { name: { es: "Mangual Explosivo", en: "Explosive Flail" }, range: "Melee", attacks: 3, rules: ["AP(2)", "Blast(3)"] }
      ],
      specialRules: ["Slow", "Shield_Wall", "Fearless"],
      mini: { height_mm: "45-55", base_mm: 40 }
    },
    {
      id: "locust_grinder",
      image: "assets/units/locust_grinder.webp",
      faction: "locust",
      era: "gow2",
      points: 110,
      name: { es: "Boomer Grinder", en: "Grinder Boomer" },
      role: { es: "Fuego de Supresión Pesado", en: "Heavy Suppression Fire" },
      stats: { quality: "4+", defense: "3+", tough: 3 },
      weapons: [
        { name: { es: "Ametralladora Mulcher", en: "Mulcher Rotary Cannon" }, range: "24\"", attacks: 5, rules: ["AP(1)", "Relentless"] },
        { name: { es: "Golpe Pesado", en: "Heavy Slam" }, range: "Melee", attacks: 2, rules: ["AP(1)"] }
      ],
      specialRules: ["Slow"],
      mini: { height_mm: "45-55", base_mm: 40 }
    },
    {
      id: "locust_ticker",
      image: "assets/units/locust_ticker.webp",
      faction: "locust",
      era: "gow2",
      points: 20,
      name: { es: "Ticker (Bomba Viviente)", en: "Ticker (Living Bomb)" },
      role: { es: "Kamikaze Rápido", en: "Fast Kamikaze" },
      stats: { quality: "5+", defense: "6+", tough: 1 },
      weapons: [
        { name: { es: "Carga de Imulsión", en: "Imulsion Charge" }, range: "Melee", attacks: 1, rules: ["AP(2)", "Blast(3)"] }
      ],
      specialRules: ["Fast", "Self-Destruct(3)", "Scout"],
      mini: { height_mm: "18-22", base_mm: 25 }
    },
    {
      id: "locust_bloodmount",
      image: "assets/units/locust_bloodmount.webp",
      faction: "locust",
      era: "gow2",
      points: 135,
      name: { es: "Bloodmount (Bestia Blindada)", en: "Bloodmount (Armored Beast)" },
      role: { es: "Caballería Pesada / Choque", en: "Heavy Shock Cavalry" },
      stats: { quality: "3+", defense: "3+", tough: 6 },
      weapons: [
        { name: { es: "Garras y Fauces Gigantes", en: "Giant Claws & Jaws" }, range: "Melee", attacks: 4, rules: ["AP(2)", "Impact(3)"] },
        { name: { es: "Jinete con Hammerburst", en: "Rider Hammerburst" }, range: "24\"", attacks: 2, rules: [] }
      ],
      specialRules: ["Fast", "Furious", "Fear(1)"],
      mini: { height_mm: "55-65", base_mm: 60 }
    },

    // ================= LAMBENT — EXPANSION (GoW 2 & 3) =================
    {
      id: "lambent_drone",
      image: "assets/units/lambent_drone.webp",
      faction: "lambent",
      era: "gow3",
      points: 35,
      name: { es: "Drone Lambent", en: "Lambent Drone" },
      role: { es: "Infantería Mutante", en: "Mutant Infantry" },
      stats: { quality: "4+", defense: "4+", tough: 1 },
      weapons: [
        { name: { es: "Rifle Hammerburst", en: "Hammerburst Rifle" }, range: "24\"", attacks: 3, rules: [] },
        { name: { es: "Tentáculo Mutante", en: "Mutant Tendril" }, range: "Melee", attacks: 2, rules: ["Rending"] }
      ],
      specialRules: ["Fearless", "Mutate"],
      mini: { height_mm: "32-36", base_mm: 32 }
    },
    {
      id: "lambent_wretch",
      image: "assets/units/lambent_wretch.webp",
      faction: "lambent",
      era: "gow3",
      points: 30,
      name: { es: "Desgraciado Lambent", en: "Lambent Wretch" },
      role: { es: "Bomba Mutante Rápida", en: "Fast Mutant Bomb" },
      stats: { quality: "5+", defense: "5+", tough: 1 },
      weapons: [
        { name: { es: "Garras Brillantes", en: "Glowing Claws" }, range: "Melee", attacks: 3, rules: ["Rending"] }
      ],
      specialRules: ["Fast", "Self-Destruct(3)", "Fearless"],
      mini: { height_mm: "20-25", base_mm: 25 }
    },
    {
      id: "lambent_drudge",
      image: "assets/units/lambent_drudge.webp",
      faction: "lambent",
      era: "gow3",
      points: 75,
      name: { es: "Drudge Lambent (Mutación de Cabeza)", en: "Lambent Drudge (Head Mutation)" },
      role: { es: "Amenaza Adaptable", en: "Adaptive Threat" },
      stats: { quality: "4+", defense: "4+", tough: 3 },
      weapons: [
        { name: { es: "Rayo de Imulsión (Cabeza)", en: "Imulsion Beam (Head)" }, range: "18\"", attacks: 2, rules: ["AP(2)"] },
        { name: { es: "Brazos Extensibles", en: "Extending Stalk Arms" }, range: "Melee", attacks: 3, rules: ["AP(1)", "Rending"] }
      ],
      specialRules: ["Fearless", "Regeneration", "Mutate"],
      mini: { height_mm: "36-42", base_mm: 40 }
    },
    {
      id: "lambent_berserker",
      image: "assets/units/lambent_berserker.webp",
      faction: "lambent",
      era: "gow3",
      points: 240,
      name: { es: "Berserker Lambent (Jefe)", en: "Lambent Berserker (Boss)" },
      role: { es: "Monstruo de Imulsión", en: "Imulsion Monster" },
      stats: { quality: "3+", defense: "2+", tough: 6 },
      weapons: [
        { name: { es: "Salto Devastador", en: "Devastating Leap" }, range: "Melee", attacks: 4, rules: ["AP(3)", "Deadly(3)", "Impact(3)"] },
        { name: { es: "Charco Tóxico de Imulsión", en: "Toxic Imulsion Pool" }, range: "6\"", attacks: 2, rules: ["Blast(3)", "AP(2)"] }
      ],
      specialRules: ["Fast", "Fearless", "Regeneration", "Mutate"],
      mini: { height_mm: "70-90", base_mm: 60 }
    }
  ],

  scenarios: [
    {
      id: "classic_skirmish",
      era: "gow1",
      pointsLimit: 300,
      name: {
        es: "Escaramuza Clásica (300 pts vs 300 pts)",
        en: "Classic Skirmish (300 pts vs 300 pts)"
      },
      description: {
        es: "Partida equilibrada de 45 minutos ideal para aprender cobertura, explosivos y combate cercano.",
        en: "Balanced 45-minute match ideal for learning cover, explosives, and close-quarters combat."
      },
      forces: [
        {
          faction: "cog",
          totalPoints: 295,
          units: [
            { id: "cgo_marcus_fenix", qty: 1, subtotal: 115 },
            { id: "cgo_dominic_santiago", qty: 1, subtotal: 95 },
            { id: "cgo_gear_francotirador", qty: 1, subtotal: 45 },
            { id: "cgo_gear_granadero", qty: 1, subtotal: 40 }
          ]
        },
        {
          faction: "locust",
          totalPoints: 290,
          units: [
            { id: "locust_guardia_theron", qty: 1, subtotal: 110 },
            { id: "locust_boomer", qty: 1, subtotal: 95 },
            { id: "locust_drone", qty: 2, subtotal: 60 },
            { id: "locust_wretch", qty: 1, subtotal: 25 }
          ]
        }
      ]
    },
    {
      id: "corpser_assault",
      era: "gow1",
      pointsLimit: 500,
      name: {
        es: "Cacería de Jefes / Asalto al Corpser (500 pts vs 500 pts)",
        en: "Boss Hunt / Corpser Assault (500 pts vs 500 pts)"
      },
      description: {
        es: "Escenario épico donde todo el Pelotón Delta enfrenta a un monstruo gigante y sus escoltas.",
        en: "Epic clash where all of Delta Squad faces a towering subterranean Corpser and its escorts."
      },
      forces: [
        {
          faction: "cog",
          totalPoints: 500,
          units: [
            { id: "cgo_marcus_fenix", qty: 1, subtotal: 115 },
            { id: "cgo_augustus_cole", qty: 1, subtotal: 100 },
            { id: "cgo_dominic_santiago", qty: 1, subtotal: 95 },
            { id: "cgo_damon_baird", qty: 1, subtotal: 95 },
            { id: "cgo_martillo_alba", qty: 1, subtotal: 65 },
            { id: "cgo_anthony_carmine", qty: 1, subtotal: 30 }
          ]
        },
        {
          faction: "locust",
          totalPoints: 500,
          units: [
            { id: "locust_corpser", qty: 1, subtotal: 320 },
            { id: "locust_drone", qty: 4, subtotal: 120 },
            { id: "locust_kryll_swarm", qty: 1, subtotal: 60 }
          ]
        }
      ]
    },
    {
      id: "berserker_tomb",
      era: "gow1",
      pointsLimit: 250,
      name: {
        es: "La Tumba de la Berserker (250 pts vs 250 pts)",
        en: "Tomb of the Berserker (250 pts vs 250 pts)"
      },
      description: {
        es: "Escenario narrativo asimétrico donde la CGO debe sobrevivir y usar el Martillo del Alba contra una Berserker.",
        en: "Asymmetric narrative scenario where the COG must survive and line up the Hammer of Dawn against a Berserker."
      },
      forces: [
        {
          faction: "cog",
          totalPoints: 250,
          units: [
            { id: "cgo_marcus_fenix", qty: 1, subtotal: 115 },
            { id: "cgo_martillo_alba", qty: 1, subtotal: 65 },
            { id: "cgo_anthony_carmine", qty: 1, subtotal: 30 },
            { id: "cgo_gear_granadero", qty: 1, subtotal: 40 }
          ]
        },
        {
          faction: "locust",
          totalPoints: 245,
          units: [
            { id: "locust_berserker", qty: 1, subtotal: 195 },
            { id: "locust_wretch", qty: 2, subtotal: 50 }
          ]
        }
      ]
    },
    {
      id: "the_hollow",
      era: "gow2",
      pointsLimit: 355,
      name: {
        es: "La Hondonada (350 pts vs 350 pts)",
        en: "Operation Hollow Storm (350 pts vs 350 pts)"
      },
      description: {
        es: "Asalto táctico donde los Kantus curan a las tropas mientras los Maulers avanzan cubriendo el terreno.",
        en: "Tactical underground assault where Kantus priests heal troops while Mauler shields push the frontline."
      },
      forces: [
        {
          faction: "cog",
          totalPoints: 355,
          units: [
            { id: "cgo_clayton_carmine", qty: 1, subtotal: 110 },
            { id: "cgo_tai_kaliso", qty: 1, subtotal: 105 },
            { id: "cgo_onyx_guard", qty: 2, subtotal: 110 },
            { id: "cgo_anthony_carmine", qty: 1, subtotal: 30 }
          ]
        },
        {
          faction: "locust",
          totalPoints: 355,
          units: [
            { id: "locust_mauler", qty: 1, subtotal: 120 },
            { id: "locust_kantus", qty: 1, subtotal: 85 },
            { id: "locust_ticker", qty: 3, subtotal: 60 },
            { id: "locust_drone", qty: 3, subtotal: 90 }
          ]
        }
      ]
    },
    {
      id: "lambent_pandemic",
      era: "gow3",
      pointsLimit: 250,
      name: {
        es: "Batalla a Tres Bandos: Pandemia Lambent (250 pts c/u)",
        en: "Three-Way Battle: Lambent Pandemic (250 pts each)"
      },
      description: {
        es: "CGO, Locust y Lambent luchan por el control de los suministros; las unidades Lambent explotan al morir.",
        en: "COG, Locust, and Lambent clash over vital supplies — beware Lambent units mutating and exploding on death."
      },
      forces: [
        {
          faction: "cog",
          totalPoints: 240,
          units: [
            { id: "cgo_samantha_byrne", qty: 1, subtotal: 85 },
            { id: "cgo_onyx_guard", qty: 2, subtotal: 110 },
            { id: "cgo_gear_lanzallamas", qty: 1, subtotal: 45 }
          ]
        },
        {
          faction: "locust",
          totalPoints: 235,
          units: [
            { id: "locust_kantus", qty: 1, subtotal: 85 },
            { id: "locust_grinder", qty: 1, subtotal: 110 },
            { id: "locust_ticker", qty: 2, subtotal: 40 }
          ]
        },
        {
          faction: "lambent",
          totalPoints: 250,
          units: [
            { id: "lambent_drudge", qty: 2, subtotal: 150 },
            { id: "lambent_drone", qty: 2, subtotal: 70 },
            { id: "lambent_wretch", qty: 1, subtotal: 30 }
          ]
        }
      ]
    }
  ],

  scaleGuide: [
    {
      tier: "small",
      type: { es: "Unidades Pequeñas", en: "Small Units" },
      examples: { es: "Wretches, Tickers", en: "Wretches, Tickers" },
      base_mm: 25,
      base_cm: "2.5 cm",
      height_mm: 25,
      height_cm: "2.5 cm"
    },
    {
      tier: "infantry",
      type: { es: "Infantería y Héroes", en: "Infantry & Heroes" },
      examples: { es: "Marcus, Dom, Cole, Baird, Gears, Drones", en: "Marcus, Dom, Cole, Baird, Gears, Drones" },
      base_mm: 32,
      base_cm: "3.2 cm",
      height_mm: 35,
      height_cm: "3.5 cm"
    },
    {
      tier: "elite",
      type: { es: "Élite y Pesados", en: "Elites & Heavies" },
      examples: { es: "Guardias Theron, Kantus, Boomers, Maulers, RAAM, Skorge", en: "Theron Guards, Kantus, Boomers, Maulers, RAAM, Skorge" },
      base_mm: 40,
      base_cm: "4.0 cm",
      height_mm: 50,
      height_cm: "5.0 cm"
    },
    {
      tier: "monster",
      type: { es: "Monstruos", en: "Monsters" },
      examples: { es: "Berserker, Bloodmount", en: "Berserker, Bloodmount" },
      base_mm: 60,
      base_cm: "6.0 cm",
      height_mm: 75,
      height_cm: "7.5 cm"
    },
    {
      tier: "boss",
      type: { es: "Jefes Gigantes", en: "Giant Bosses" },
      examples: { es: "Corpser, Brumak", en: "Corpser, Brumak" },
      base_mm: 100,
      base_cm: "10.0 cm",
      height_mm: 100,
      height_cm: "10.0 cm"
    }
  ]
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = GOW_DATA;
} else {
  window.GOW = window.GOW || {};
  window.GOW.data = GOW_DATA;
}
