(() => {
  "use strict";

  const MIN_PROVERBS_PER_SCREEN = 30;
  const HEADER_ROTATE_MS = 15 * 60 * 1000;

  const QUOTE_COLLECTIONS = [
    {
      title: "THE BITTER LESSON",
      author: "Rich Sutton - March 13, 2019",
      quotes: [
        "THE BIGGEST LESSON FROM 70 YEARS OF AI RESEARCH IS THAT GENERAL METHODS THAT LEVERAGE COMPUTATION ARE ULTIMATELY THE MOST EFFECTIVE.",
        "THE ULTIMATE REASON FOR THIS IS MOORE'S LAW.",
        "THE COST PER UNIT OF COMPUTATION CONTINUES TO FALL EXPONENTIALLY.",
        "MOST AI RESEARCH HAS BEEN CONDUCTED AS IF THE COMPUTATION AVAILABLE TO THE AGENT WERE CONSTANT.",
        "OVER A SLIGHTLY LONGER TIME THAN A TYPICAL RESEARCH PROJECT, MASSIVELY MORE COMPUTATION INEVITABLY BECOMES AVAILABLE.",
        "SEEKING AN IMPROVEMENT THAT MAKES A DIFFERENCE IN THE SHORTER TERM, RESEARCHERS SEEK TO LEVERAGE HUMAN KNOWLEDGE OF THE DOMAIN.",
        "THE ONLY THING THAT MATTERS IN THE LONG RUN IS THE LEVERAGING OF COMPUTATION.",
        "THE HUMAN-KNOWLEDGE APPROACH TENDS TO COMPLICATE METHODS IN WAYS THAT MAKE THEM LESS SUITED TO LEVERAGING COMPUTATION.",
        "IN COMPUTER CHESS, THE METHODS THAT DEFEATED KASPAROV IN 1997 WERE BASED ON MASSIVE, DEEP SEARCH.",
        "A SIMPLER, SEARCH-BASED APPROACH WITH SPECIAL HARDWARE AND SOFTWARE PROVED VASTLY MORE EFFECTIVE.",
        "THEY SAID BRUTE FORCE SEARCH MAY HAVE WON THIS TIME, BUT IT WAS NOT A GENERAL STRATEGY.",
        "A SIMILAR PATTERN OF RESEARCH PROGRESS WAS SEEN IN COMPUTER GO, ONLY DELAYED BY A FURTHER 20 YEARS.",
        "ALL THOSE EFFORTS TO AVOID SEARCH PROVED IRRELEVANT, OR WORSE, ONCE SEARCH WAS APPLIED EFFECTIVELY AT SCALE.",
        "LEARNING BY SELF PLAY IS LIKE SEARCH IN THAT IT ENABLES MASSIVE COMPUTATION TO BE BROUGHT TO BEAR.",
        "SEARCH AND LEARNING ARE THE TWO MOST IMPORTANT CLASSES OF TECHNIQUES FOR UTILIZING MASSIVE AMOUNTS OF COMPUTATION.",
        "IN SPEECH RECOGNITION, THE STATISTICAL METHODS WON OUT OVER THE HUMAN-KNOWLEDGE-BASED METHODS.",
        "STATISTICS AND COMPUTATION CAME TO DOMINATE NATURAL LANGUAGE PROCESSING.",
        "DEEP LEARNING METHODS RELY EVEN LESS ON HUMAN KNOWLEDGE, AND USE EVEN MORE COMPUTATION.",
        "IN COMPUTER VISION, THERE HAS BEEN A SIMILAR PATTERN.",
        "MODERN DEEP-LEARNING NEURAL NETWORKS USE ONLY CONVOLUTION AND CERTAIN KINDS OF INVARIANCES, AND PERFORM MUCH BETTER.",
        "AS A FIELD, WE STILL HAVE NOT THOROUGHLY LEARNED THIS LESSON.",
        "WE HAVE TO LEARN THE BITTER LESSON THAT BUILDING IN HOW WE THINK WE THINK DOES NOT WORK IN THE LONG RUN.",
        "AI RESEARCHERS HAVE OFTEN TRIED TO BUILD KNOWLEDGE INTO THEIR AGENTS.",
        "THIS ALWAYS HELPS IN THE SHORT TERM, AND IS PERSONALLY SATISFYING TO THE RESEARCHER.",
        "IN THE LONG RUN IT PLATEAUS AND EVEN INHIBITS FURTHER PROGRESS.",
        "BREAKTHROUGH PROGRESS EVENTUALLY ARRIVES BY AN OPPOSING APPROACH BASED ON SCALING COMPUTATION BY SEARCH AND LEARNING.",
        "THE EVENTUAL SUCCESS IS TINGED WITH BITTERNESS, OFTEN INCOMPLETELY DIGESTED.",
        "THE GREAT POWER OF GENERAL PURPOSE METHODS IS THAT THEY CONTINUE TO SCALE WITH INCREASED COMPUTATION.",
        "THE TWO METHODS THAT SEEM TO SCALE ARBITRARILY IN THIS WAY ARE SEARCH AND LEARNING.",
        "THE ACTUAL CONTENTS OF MINDS ARE TREMENDOUSLY, IRREDEEMABLY COMPLEX.",
        "WE SHOULD STOP TRYING TO FIND SIMPLE WAYS TO THINK ABOUT THE CONTENTS OF MINDS.",
        "WE SHOULD BUILD IN ONLY THE META-METHODS THAT CAN FIND AND CAPTURE ARBITRARY COMPLEXITY.",
        "ESSENTIAL TO THESE METHODS IS THAT THEY CAN FIND GOOD APPROXIMATIONS.",
        "THE SEARCH FOR APPROXIMATIONS SHOULD BE BY OUR METHODS, NOT BY US.",
        "WE WANT AI AGENTS THAT CAN DISCOVER LIKE WE CAN, NOT WHICH CONTAIN WHAT WE HAVE DISCOVERED.",
        "EVERY DECADE OF AI HISTORY ENDS WITH COMPUTATION OUTPACING HUMAN INGENUITY.",
        "THE MACHINES THAT WON DID NOT KNOW THE RULES WE THOUGHT WERE ESSENTIAL.",
        "SCALE IS NOT THE ENEMY OF ELEGANCE; IT IS THE REVEALER OF TRUTH.",
        "HAND-CRAFTED FEATURES WERE HYPOTHESES; NEURAL NETWORKS ARE EXPERIMENTS.",
        "THE LESSON IS BITTER BECAUSE IT CONTRADICTS OUR INTUITION ABOUT UNDERSTANDING.",
        "WHAT WE CALL INTELLIGENCE IN MACHINES IS PATTERN FINDING AT SCALE.",
        "THE HISTORY OF AI IS A HISTORY OF HUMILITY ENFORCED BY REALITY.",
        "WE CANNOT SHORTCUT THE COMPUTATION NEEDED TO MODEL THE WORLD.",
        "EVERY EXPERT SYSTEM THAT FAILED TAUGHT US TO TRUST SCALE OVER STRUCTURE.",
        "THE UNIVERSE REWARDS GENERAL METHODS BECAUSE THE UNIVERSE IS GENERAL."
      ]
    },
    {
      title: "SCALING LAWS PLAYBOOK",
      author: "AI Research Community - Curated Aphorisms",
      quotes: [
        "PERFORMANCE FOLLOWS SCALE WHEN DATA, MODEL SIZE, AND COMPUTE GROW TOGETHER.",
        "THE CURVE DOES NOT CARE ABOUT OPINION; MEASURE IT AND PLAN AROUND IT.",
        "PREDICTABLE LOSS CURVES TURN RESEARCH INTO ENGINEERING.",
        "THE BEST BASELINE IS THE SIMPLEST THING THAT SCALES.",
        "IF A METHOD BREAKS AT 10X SCALE, IT WAS A DEMO, NOT A STRATEGY.",
        "PRETRAIN BROADLY, SPECIALIZE LATE.",
        "CAPACITY PLANNING IS A MODEL DECISION.",
        "EVALUATION SETS SHOULD GROW WITH MODEL CAPABILITY.",
        "SMALL BENCHMARK WINS WITHOUT ROBUSTNESS ARE NOISE.",
        "DATA QUALITY AND DATA DIVERSITY COMPOUND OVER TIME.",
        "INFERENCE COST IS PART OF MODEL ACCURACY.",
        "LATENCY BUDGETS SHOULD BE TREATED AS FIRST-CLASS CONSTRAINTS.",
        "AUTOMATED REGRESSION TESTS ARE THE MEMORY OF THE RESEARCH TEAM.",
        "PROMPTING IS A TEMPORARY INTERFACE; LEARNING IS THE DURABLE ADVANTAGE.",
        "DISTILLATION TRADES FLOPS FOR DESIGN DISCIPLINE.",
        "ALIGNMENT WORK STARTS BEFORE LAUNCH, NOT AFTER INCIDENTS.",
        "TOOL USE SHOULD BE TRAINED, NOT JUST SCRIPTED.",
        "RELIABILITY IS WON IN THE LONG TAIL OF EDGE CASES.",
        "MODEL CARDS SHOULD INCLUDE COST, SPEED, AND FAILURE SHAPES.",
        "A DATA FLYWHEEL BEATS A ONE-TIME DATA DUMP.",
        "THE BEST RESEARCH TEAMS KEEP A LIVING LEADERBOARD.",
        "HARDWARE CHOICES QUIETLY SHAPE ALGORITHM CHOICES.",
        "COMPUTE EFFICIENCY IS A PRODUCT FEATURE, NOT JUST A RESEARCH METRIC.",
        "YOU CANNOT OPTIMIZE WHAT YOU DO NOT PROFILE.",
        "WHEN METRICS CONFLICT, CHOOSE THE ONE USERS FEEL.",
        "SAMPLING STRATEGY OFTEN MATTERS MORE THAN ANOTHER DECIMAL OF LOSS.",
        "ROBUST SYSTEMS NEED REDUNDANCY IN BOTH MODELS AND GUARDRAILS.",
        "SCALE EXPOSES HIDDEN COUPLING BETWEEN COMPONENTS.",
        "OBSERVABILITY SHOULD EXIST BEFORE THE FIRST CUSTOMER SESSION.",
        "ITERATION SPEED IS A FORCE MULTIPLIER FOR RESEARCH.",
        "THE BEST ARCHITECTURE IS THE ONE YOUR TEAM CAN IMPROVE WEEKLY.",
        "LONG-TERM ADVANTAGE COMES FROM LEARNING LOOPS, NOT SINGLE RELEASES.",
        "THE EXPONENT IN THE SCALING LAW IS YOUR MOST IMPORTANT HYPERPARAMETER.",
        "TRAIN ON DIVERSE DATA EVEN WHEN YOUR TASK IS NARROW.",
        "THE OPTIMAL TOKEN BUDGET IS THE ONE YOUR INFERENCE COST CAN SUSTAIN.",
        "PRE-TRAINING IS INVESTMENT; FINE-TUNING IS DIVIDENDS.",
        "EMERGENT CAPABILITIES APPEAR AT THRESHOLDS, NOT GRADUALLY.",
        "BENCHMARK SATURATION IS A SIGN TO BUILD HARDER BENCHMARKS.",
        "MODEL MERGING IS CHEAPER THAN TRAINING FROM SCRATCH.",
        "WEIGHT DECAY IS THE SIMPLEST FORM OF REGULARIZATION THAT SCALES.",
        "LARGER MODELS ARE MORE CALIBRATED, NOT LESS.",
        "ARCHITECTURE SIMPLICITY AT SCALE BEATS CLEVERNESS AT SMALL SCALE."
      ]
    },
    {
      title: "AI ENGINEERING COMMON WISDOM",
      author: "Human Collective Practice - Curated Field Notes",
      quotes: [
        "SHIP SMALL, MEASURE HARD, ITERATE FAST.",
        "WORKING SOFTWARE BEATS PERFECT SLIDES.",
        "IF USERS CANNOT FEEL THE IMPROVEMENT, IT IS NOT AN IMPROVEMENT.",
        "PRODUCT VELOCITY REQUIRES TECHNICAL DISCIPLINE.",
        "AUTOMATE THE BORING PARTS SO HUMANS CAN FOCUS ON JUDGMENT.",
        "WRITE DOWN ASSUMPTIONS BEFORE RUNNING THE EXPERIMENT.",
        "EVERY OUTAGE IS A DESIGN REVIEW IN DISGUISE.",
        "CLEAR OWNERSHIP PREVENTS SILENT FAILURE.",
        "A GREAT ONCALL ROTATION IS A COMPETITIVE ADVANTAGE.",
        "SANE DEFAULTS BEAT COMPLEX CONFIGURATION.",
        "STABLE INTERFACES ACCELERATE TEAMS.",
        "DEPLOYMENT FREQUENCY IS A CULTURE SIGNAL.",
        "RISKY CHANGES NEED SMALL BLAST RADIUS.",
        "ROLLBACK SHOULD BE FASTER THAN ROOT-CAUSE ANALYSIS.",
        "THE LOG YOU DID NOT ADD IS THE BUG YOU CANNOT EXPLAIN.",
        "SECURITY AND PRIVACY ARE PRODUCT REQUIREMENTS.",
        "PROMPTS, WEIGHTS, AND TOOLS SHOULD BE VERSIONED TOGETHER.",
        "ONE SOURCE OF TRUTH BEATS FIVE COPIES OF ALMOST-TRUTH.",
        "ARCHITECTURE DECISIONS SHOULD AGE WELL UNDER HEADCOUNT GROWTH.",
        "OPTIMIZE FOR TEAM LEARNING, NOT HEROICS.",
        "EXPERIMENTS WITHOUT BASELINES ARE STORIES, NOT EVIDENCE.",
        "MAKE FAILURE MODES LEGIBLE TO HUMANS.",
        "TOKEN ECONOMY IS PART OF UX DESIGN.",
        "SAFETY CHECKS SHOULD FAIL CLOSED WHEN CONFIDENCE IS LOW.",
        "A MODEL THAT CANNOT BE MONITORED CANNOT BE TRUSTED.",
        "DON'T LET INFRASTRUCTURE DEBT HIDE BEHIND MODEL EXCITEMENT.",
        "SUCCESS METRICS MUST INCLUDE RETENTION, NOT JUST CLICKS.",
        "GOOD TOOLING REDUCES ARGUMENTS AND IMPROVES DECISIONS.",
        "DOCUMENTATION IS PART OF THE INTERFACE.",
        "WHEN IN DOUBT, SIMPLIFY THE DATA FLOW.",
        "THE BEST FEATURE FLAG IS THE ONE YOU REMOVE QUICKLY.",
        "DISCIPLINED EXECUTION TURNS RESEARCH INTO REAL PRODUCTS.",
        "A PROMPT THAT WORKS ONCE IS A HYPOTHESIS, NOT A SOLUTION.",
        "GOLDEN DATASETS AGE FASTER THAN GOLDEN MODELS.",
        "HUMAN EVALUATION IS EXPENSIVE BECAUSE IT IS IRREPLACEABLE.",
        "SYSTEM PROMPTS ARE POLICY DOCUMENTS; TREAT THEM AS SUCH.",
        "CACHING IS THE FASTEST INFERENCE OPTIMIZATION.",
        "THE FIRST DEMO SHOULD TAKE HOURS, NOT MONTHS.",
        "CONTEXT WINDOWS ARE GROWING; RETRIEVAL SKILLS STILL MATTER.",
        "LATENCY COMPOUNDS ACROSS SERVICE BOUNDARIES.",
        "EVERY AI PRODUCT NEEDS AN ESCAPE HATCH TO HUMAN JUDGMENT.",
        "YOUR MODEL'S CONFIDENCE AND YOUR USER'S TRUST ARE DIFFERENT METRICS."
      ]
    }
  ];

  const ALL_QUOTES = QUOTE_COLLECTIONS.flatMap((collection) => collection.quotes);

  const canvas = document.getElementById("matrix");
  const ctx = canvas.getContext("2d", { alpha: false });
  const hudTitle = document.querySelector(".hud .title");
  const hudAuthor = document.querySelector(".hud .author");

  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  const makeShuffledPicker = (items) => {
    let bag = [];

    return () => {
      if (bag.length === 0) {
        bag = items.map((_, index) => index);
        for (let i = bag.length - 1; i > 0; i -= 1) {
          const j = randInt(0, i);
          [bag[i], bag[j]] = [bag[j], bag[i]];
        }
      }

      return items[bag.pop()];
    };
  };

  let pickQuote = makeShuffledPicker(ALL_QUOTES);
  let featuredCollectionIndex = 0;

  const state = {
    width: 0,
    height: 0,
    dpr: 1,
    glyphSize: 18,
    lineHeight: 22,
    columns: 0,
    rows: 0,
    streams: [],
    lastFrame: 0
  };

  const updateHeader = () => {
    const featured = QUOTE_COLLECTIONS[featuredCollectionIndex];
    if (hudTitle) {
      hudTitle.textContent = featured.title;
    }
    if (hudAuthor) {
      hudAuthor.textContent = featured.author;
    }
  };

  class Stream {
    constructor(column, rows) {
      this.column = column;
      this.reset(rows, true);
    }

    reset(rows, initial = false) {
      this.quote = pickQuote();
      this.cursor = randInt(0, this.quote.length - 1);
      this.length = randInt(10, 34);
      this.speed = Math.random() * 0.16 + 0.08;
      this.stepAccumulator = 0;
      this.y = initial ? randInt(-rows, rows) : randInt(-rows, 0);
      this.glitchChance = Math.random() * 0.03 + 0.002;
    }

    update(rows) {
      this.stepAccumulator += this.speed;
      while (this.stepAccumulator >= 1) {
        this.y += 1;
        this.cursor = (this.cursor + 1) % this.quote.length;
        this.stepAccumulator -= 1;
      }

      if (this.y - this.length > rows || Math.random() < this.glitchChance * 0.02) {
        this.reset(rows);
      }
    }

    draw(ctx, glyphSize, lineHeight, rows) {
      const x = this.column * glyphSize + glyphSize * 0.12;

      for (let tail = 0; tail < this.length; tail += 1) {
        const row = this.y - tail;
        if (row < 0 || row > rows) {
          continue;
        }

        const quoteIndex =
          (this.cursor - tail + this.quote.length * 8) % this.quote.length;
        const char = this.quote[quoteIndex] || " ";

        if (tail === 0) {
          ctx.fillStyle = "rgba(220, 255, 232, 0.98)";
        } else if (tail < 3) {
          ctx.fillStyle = "rgba(128, 255, 176, 0.9)";
        } else {
          const alpha = Math.pow(1 - tail / this.length, 1.25);
          ctx.fillStyle = `rgba(34, 255, 123, ${alpha * 0.72})`;
        }

        ctx.fillText(char, x, row * lineHeight);
      }
    }
  }

  function computeGlyphSize() {
    const byWidth = state.width / 96;
    const byHeight = state.height / 54;
    const preferred = Math.floor(clamp(Math.min(byWidth, byHeight), 12, 30));
    const capForMinColumns = Math.floor(state.width / MIN_PROVERBS_PER_SCREEN);

    if (capForMinColumns > 0) {
      return Math.max(8, Math.min(preferred, capForMinColumns));
    }

    return preferred;
  }

  function setupCanvas() {
    state.width = window.innerWidth;
    state.height = window.innerHeight;
    state.dpr = window.devicePixelRatio || 1;

    canvas.width = Math.floor(state.width * state.dpr);
    canvas.height = Math.floor(state.height * state.dpr);
    canvas.style.width = `${state.width}px`;
    canvas.style.height = `${state.height}px`;

    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    ctx.textBaseline = "top";
    ctx.textAlign = "left";

    state.glyphSize = computeGlyphSize();
    state.lineHeight = Math.floor(state.glyphSize * 1.18);
    state.columns = Math.max(
      MIN_PROVERBS_PER_SCREEN,
      Math.floor(state.width / state.glyphSize)
    );
    state.rows = Math.max(14, Math.floor(state.height / state.lineHeight));

    ctx.font = `700 ${state.glyphSize}px "JetBrains Mono", "Fira Code", Consolas, Menlo, Monaco, monospace`;

    state.streams = Array.from(
      { length: state.columns },
      (_, column) => new Stream(column, state.rows)
    );

    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, state.width, state.height);
  }

  function rotateHeaderCollection() {
    featuredCollectionIndex =
      (featuredCollectionIndex + 1) % QUOTE_COLLECTIONS.length;
    updateHeader();

    // Re-shuffle global quote order on each 15-minute header roll.
    pickQuote = makeShuffledPicker(ALL_QUOTES);
    for (const stream of state.streams) {
      stream.reset(state.rows);
    }
  }

  function render(now) {
    const delta = now - state.lastFrame;
    state.lastFrame = now;

    const fade = clamp(0.08 + delta / 2600, 0.08, 0.18);
    ctx.fillStyle = `rgba(0, 0, 0, ${fade})`;
    ctx.fillRect(0, 0, state.width, state.height);

    for (const stream of state.streams) {
      stream.update(state.rows);
      stream.draw(ctx, state.glyphSize, state.lineHeight, state.rows);
    }

    requestAnimationFrame(render);
  }

  async function toggleFullscreen() {
    if (document.fullscreenElement) {
      await document.exitFullscreen().catch(() => {});
      return;
    }

    await document.documentElement.requestFullscreen().catch(() => {});
  }

  window.addEventListener("resize", setupCanvas, { passive: true });

  window.addEventListener("dblclick", () => {
    toggleFullscreen();
  });

  window.addEventListener("keydown", (event) => {
    if (event.key.toLowerCase() === "f") {
      toggleFullscreen();
    }

    if (event.key.toLowerCase() === "n") {
      rotateHeaderCollection();
    }
  });

  document.addEventListener(
    "pointerdown",
    () => {
      toggleFullscreen();
    },
    { once: true, passive: true }
  );

  updateHeader();
  setInterval(rotateHeaderCollection, HEADER_ROTATE_MS);

  setupCanvas();
  requestAnimationFrame((t) => {
    state.lastFrame = t;
    render(t);
  });
})();
