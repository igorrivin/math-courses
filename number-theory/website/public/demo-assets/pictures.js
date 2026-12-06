(() => {
  "use strict";

  const paper = "#faf6ec";
  const ink = "#263f43";
  const teal = "#287773";
  const red = "#bf5238";

  function gcd(a, b) {
    while (b) [a, b] = [b, a % b];
    return a;
  }

  function setText(id, value) {
    const output = document.getElementById(id);
    if (output && output.textContent !== value) output.textContent = value;
  }

  function drawingSurface(canvas) {
    const { width, height } = canvas.getBoundingClientRect();
    if (width < 1 || height < 1) return null;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    const density = window.devicePixelRatio || 1;
    const pixelsWide = Math.round(width * density);
    const pixelsHigh = Math.round(height * density);
    if (canvas.width !== pixelsWide) canvas.width = pixelsWide;
    if (canvas.height !== pixelsHigh) canvas.height = pixelsHigh;
    ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    ctx.fillStyle = paper;
    ctx.fillRect(0, 0, width, height);
    return { ctx, width, height };
  }

  function sizeListener(canvas, redraw) {
    if ("ResizeObserver" in window) new ResizeObserver(redraw).observe(canvas);
    window.addEventListener("resize", redraw);
    redraw();
  }

  function line(ctx, x1, y1, x2, y2) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  function disk(ctx, x, y, radius) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.fill();
  }

  const fordWindows = {
    cover: {
      low: [1, 4], high: [2, 3], height: 13 / 50,
      parents: [[1, 3], [1, 2]], child: [2, 5],
      labels: [[1, 4], [1, 3], [2, 5], [1, 2], [3, 5], [2, 3]],
    },
    gap: {
      low: [1, 3], high: [2, 5], height: 1 / 26,
      parents: [[1, 3], [2, 5]], child: [3, 8],
      labels: [[1, 3], [4, 11], [3, 8], [5, 13], [2, 5]],
    },
  };
  const fordColors = { "1/3": teal, "2/5": "#dfb153", "1/2": red };
  const fordPalette = ["#b3cec1", "#8fb9b0", "#d0b990", "#9eb7c4", "#a8c9c1"];

  function reducedFractions(order) {
    const fractions = [];
    for (let den = 1; den <= order; den++) {
      for (let num = 0; num <= den; num++) {
        if (gcd(num, den) === 1) fractions.push([num, den]);
      }
    }
    return fractions;
  }

  function fordPicture(canvas, order, view) {
    const fractions = reducedFractions(order);
    const [[a, b], [c, d]] = view.parents;
    const count = fractions.filter(([num, den]) => num * b > a * den && num * d < c * den).length;
    const child = view.child.join("/");
    const entryOrder = view.child[1];
    const status = order < entryOrder ? `${child} first appears at order ${entryOrder}.`
      : `${child} entered at order ${entryOrder} and touches both parents.`;
    setText("ford-summary", `Order ${order} has ${count} reduced ${count === 1 ? "fraction" : "fractions"} strictly between ${a}/${b} and ${c}/${d}. ${status}`);
    const surface = drawingSurface(canvas);
    if (!surface) return;
    const { ctx, width, height } = surface;
    const [lo, hi] = [view.low, view.high].map(([p, q]) => p / q);
    const scale = Math.min((width - 36) / (hi - lo), (height - 36) / view.height);
    if (scale <= 0) return;
    const left = (width - (hi - lo) * scale) / 2;
    const baseline = (height + view.height * scale - 22) / 2;
    ctx.save();
    ctx.beginPath();
    ctx.rect(left, baseline - view.height * scale, (hi - lo) * scale, view.height * scale);
    ctx.clip();
    for (const [num, den] of fractions) {
      const radius = 1 / (2 * den * den);
      const center = num / den;
      if (center + radius <= lo || center - radius >= hi) continue;
      const name = `${num}/${den}`;
      const x = left + (center - lo) * scale;
      const r = radius * scale;
      const y = baseline - r;
      ctx.fillStyle = fordColors[name] || fordPalette[den % fordPalette.length];
      if (den === 1) ctx.fillStyle = "#e1e8dc";
      if (view === fordWindows.gap && name === "3/8") ctx.fillStyle = red;
      disk(ctx, x, y, r);
      ctx.strokeStyle = "#3b5754";
      ctx.lineWidth = den <= 8 ? 0.9 : 0.5;
      ctx.stroke();

      // Clip the engraved arcs to the mathematically exact circle boundary.
      if (den >= 2 && den <= 4 && r > 20) {
        ctx.save();
        ctx.clip();
        ctx.strokeStyle = "rgba(255, 250, 233, 0.25)";
        ctx.lineWidth = 0.8;
        const spacing = Math.max(4, r / 32);
        for (let arc = 0.5 * r; arc < 2.6 * r; arc += spacing) {
          ctx.beginPath();
          ctx.arc(x - 0.8 * r, y - 0.95 * r, arc, 0, 2 * Math.PI);
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    const trio = [view.parents[0], view.child, view.parents[1]];
    for (let i = 0; i < trio.length; i++) {
      for (let j = i + 1; j < trio.length; j++) {
        const [[p, q], [u, v]] = [trio[i], trio[j]];
        if (q > order || v > order) continue;
        const r = 1 / (2 * q * q);
        const s = 1 / (2 * v * v);
        const x = (s * p / q + r * u / v) / (r + s);
        const y = 2 * r * s / (r + s);
        ctx.fillStyle = ink;
        disk(ctx, left + (x - lo) * scale, baseline - y * scale, 2.4);
      }
    }
    ctx.restore();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1;
    line(ctx, left, baseline, left + (hi - lo) * scale, baseline);
    ctx.fillStyle = ink;
    ctx.font = "14px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    for (const [num, den] of view.labels) {
      const value = num / den;
      if (den > order && value !== lo && value !== hi) continue;
      const x = left + (value - lo) * scale;
      line(ctx, x, baseline, x, baseline + 4);
      ctx.fillText(`${num}/${den}`, x, baseline + 7);
    }
    canvas.dataset.drawn = "true";
  }

  function continuedFraction(p, q) {
    const digits = [];
    while (q) {
      digits.push(Math.floor(p / q));
      [p, q] = [q, p % q];
    }
    return digits.length === 1 ? `[${digits[0]}]` : `[${digits[0]}; ${digits.slice(1).join(", ")}]`;
  }

  function pixelPath(run, rise) {
    const rows = [0], lowerRows = [0], ties = [];
    let row = 0, decision = 2 * rise - run;
    let lowerWord = "", nearestWord = "";
    for (let x = 1; x <= run; x++) {
      if (decision === 0) ties.push(x);
      if (decision >= 0) {
        row++;
        decision -= 2 * run;
      }
      decision += 2 * rise;
      const lower = Math.floor(x * rise / run);
      nearestWord += row - rows[x - 1];
      lowerWord += lower - lowerRows[x - 1];
      rows.push(row);
      lowerRows.push(lower);
    }
    return { rows, lowerRows, ties, nearestWord, lowerWord };
  }

  function pixelPicture(canvas, run, rise, path) {
    const surface = drawingSurface(canvas);
    if (!surface) return;
    const { ctx, width, height } = surface;
    const cell = Math.min((width - 38) / (run + 1), (height - 69) / (rise + 1));
    if (cell <= 0) return;
    const plotWidth = cell * (run + 1), plotHeight = cell * (rise + 1);
    const left = (width - plotWidth + 18) / 2;
    const top = (height - plotHeight - 3) / 2;
    const bottom = top + plotHeight;
    const cx = x => left + (x + 0.5) * cell;
    const cy = y => bottom - (y + 0.5) * cell;

    ctx.strokeStyle = "#c4cfc8";
    ctx.lineWidth = 0.7;
    for (let x = 0; x <= run + 1; x++) line(ctx, left + x * cell, top, left + x * cell, bottom);
    for (let y = 0; y <= rise + 1; y++) line(ctx, left, top + y * cell, left + plotWidth, top + y * cell);

    for (let x = 0; x <= run; x++) {
      ctx.fillStyle = "#a6cfc4";
      ctx.strokeStyle = "#558880";
      ctx.fillRect(left + x * cell, cy(path.rows[x]) - cell / 2, cell, cell);
      ctx.strokeRect(left + x * cell, cy(path.rows[x]) - cell / 2, cell, cell);
    }
    ctx.strokeStyle = red;
    ctx.lineWidth = 2.2;
    line(ctx, cx(0), cy(0), cx(run), cy(rise));
    const marker = Math.min(13, cell * 0.62);
    for (let x = 0; x <= run; x++) {
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.25;
      ctx.strokeRect(cx(x) - marker / 2, cy(path.lowerRows[x]) - marker / 2, marker, marker);
      ctx.fillStyle = ink;
      disk(ctx, cx(x), cy(path.rows[x]), Math.min(3.3, marker * 0.3));
    }

    ctx.fillStyle = ink;
    ctx.font = "11px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    const step = Math.max(1, Math.ceil(23 / cell));
    for (let x = 0; x <= run; x++) {
      if (x === 0 || x === run || (x % step === 0 && x <= run - step)) ctx.fillText(String(x), cx(x), bottom + 4);
    }
    ctx.fillText("Column", left + plotWidth / 2, bottom + 18);
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    for (let y = 0; y <= rise; y++) {
      if (y === 0 || y === rise || (y % step === 0 && y <= rise - step)) ctx.fillText(String(y), left - 5, cy(y));
    }

    const legend = [
      ["Exact line", 19], ["Lower", 14], ["Nearest", 14],
    ];
    ctx.font = "12px system-ui, sans-serif";
    const legendWidth = legend.reduce((sum, [label, icon]) => sum + icon + ctx.measureText(label).width + 16, -16);
    let x = (width - legendWidth) / 2;
    ctx.textAlign = "left";
    for (const [label, icon] of legend) {
      if (label === "Exact line") {
        ctx.strokeStyle = red;
        ctx.lineWidth = 2.2;
        line(ctx, x, 14, x + 14, 14);
      } else if (label === "Lower") {
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.25;
        ctx.strokeRect(x + 1, 10, 8, 8);
      } else {
        ctx.fillStyle = "#a6cfc4";
        ctx.fillRect(x, 9, 10, 10);
        ctx.fillStyle = ink;
        disk(ctx, x + 5, 14, 2.4);
      }
      ctx.fillStyle = ink;
      ctx.fillText(label, x + icon, 14);
      x += icon + ctx.measureText(label).width + 16;
    }
    canvas.dataset.drawn = "true";
  }

  function start() {
    const byId = id => document.getElementById(id);
    const ford = byId("ford-canvas"), order = byId("ford-order"), view = byId("ford-window");
    if (ford && order && view) {
      const redraw = () => {
        setText("ford-order-value", order.value);
        fordPicture(ford, Number(order.value), fordWindows[view.value] || fordWindows.cover);
      };
      order.addEventListener("input", redraw);
      view.addEventListener("change", redraw);
      sizeListener(ford, redraw);
    }
    const pixels = byId("pixel-canvas"), runInput = byId("pixel-run"), riseInput = byId("pixel-rise");
    if (pixels && runInput && riseInput) {
      const redraw = () => {
        const run = Number(runInput.value);
        riseInput.max = String(run);
        const rise = Math.min(Number(riseInput.value), run);
        riseInput.value = String(rise);
        const path = pixelPath(run, rise);
        const repeat = gcd(run, rise), a = rise / repeat, b = run / repeat;
        // For the reduced slope a/b, the midpoint offset requires
        // a left rotation by t satisfying t*a ≡ floor(b/2) mod b.
        let shift = 0;
        while ((shift * a) % b !== Math.floor(b / 2)) shift++;
        const rotation = `Rotate the ${b}-step lower block left by ${shift} ${shift === 1 ? "column" : "columns"}`;
        const repetition = repeat > 1 ? ` and repeat it ${repeat} times` : "";
        let tieText = "No exact midpoint ties.";
        if (path.ties.length > 0) {
          const n = path.ties.length;
          const columns = n <= 2 ? ` at ${n === 1 ? "column" : "columns"} ${path.ties.join(" and ")}` : "";
          tieText = `${n} exact midpoint ${n === 1 ? "tie" : "ties"}${columns} ${n === 1 ? "rounds" : "round"} upward.`;
        }
        setText("pixel-run-value", runInput.value);
        setText("pixel-rise-value", riseInput.value);
        setText("pixel-cf", continuedFraction(rise, run));
        setText("pixel-lower", path.lowerWord);
        setText("pixel-nearest", path.nearestWord);
        setText("pixel-summary", rotation + repetition + " to get the nearest word. " + tieText);
        pixelPicture(pixels, run, rise, path);
      };
      runInput.addEventListener("input", redraw);
      riseInput.addEventListener("input", redraw);
      byId("pixel-half")?.addEventListener("click", () => {
        runInput.value = "4";
        riseInput.value = "2";
        redraw();
      });
      sizeListener(pixels, redraw);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true });
  else start();
})();
