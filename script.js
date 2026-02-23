(() => {
  "use strict";

  // Key lines from Rich Sutton's "The Bitter Lesson" (2019).
  const RAIN_QUOTES = [
    "THE BIGGEST LESSON FROM 70 YEARS OF AI RESEARCH IS THAT GENERAL METHODS THAT LEVERAGE COMPUTATION ARE ULTIMATELY THE MOST EFFECTIVE.",
    "THE ONLY THING THAT MATTERS IN THE LONG RUN IS THE LEVERAGING OF COMPUTATION.",
    "SEARCH AND LEARNING ARE THE TWO MOST IMPORTANT CLASSES OF TECHNIQUES FOR UTILIZING MASSIVE AMOUNTS OF COMPUTATION.",
    "WE HAVE TO LEARN THE BITTER LESSON THAT BUILDING IN HOW WE THINK WE THINK DOES NOT WORK IN THE LONG RUN.",
    "BREAKTHROUGH PROGRESS EVENTUALLY ARRIVES BY AN OPPOSING APPROACH BASED ON SCALING COMPUTATION BY SEARCH AND LEARNING.",
    "THE GREAT POWER OF GENERAL PURPOSE METHODS IS THAT THEY CONTINUE TO SCALE WITH INCREASED COMPUTATION.",
    "THE TWO METHODS THAT SEEM TO SCALE ARBITRARILY IN THIS WAY ARE SEARCH AND LEARNING.",
    "WE WANT AI AGENTS THAT CAN DISCOVER LIKE WE CAN, NOT WHICH CONTAIN WHAT WE HAVE DISCOVERED."
  ];

  const canvas = document.getElementById("matrix");
  const ctx = canvas.getContext("2d", { alpha: false });

  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = (items) => items[Math.floor(Math.random() * items.length)];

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

  class Stream {
    constructor(column, rows) {
      this.column = column;
      this.reset(rows, true);
    }

    reset(rows, initial = false) {
      this.quote = pick(RAIN_QUOTES);
      this.cursor = randInt(0, this.quote.length - 1);
      this.length = randInt(10, 34);
      // Slower cinematic rain for large-screen display.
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
    return Math.floor(clamp(Math.min(byWidth, byHeight), 14, 30));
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
    state.columns = Math.max(18, Math.floor(state.width / state.glyphSize));
    state.rows = Math.max(14, Math.floor(state.height / state.lineHeight));

    ctx.font = `700 ${state.glyphSize}px "JetBrains Mono", "Fira Code", Consolas, Menlo, Monaco, monospace`;

    state.streams = Array.from(
      { length: state.columns },
      (_, column) => new Stream(column, state.rows)
    );

    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, state.width, state.height);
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
  });

  document.addEventListener(
    "pointerdown",
    () => {
      toggleFullscreen();
    },
    { once: true, passive: true }
  );

  setupCanvas();
  requestAnimationFrame((t) => {
    state.lastFrame = t;
    render(t);
  });
})();
