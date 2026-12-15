/**
 * Flood fill the paint layer while respecting boundaries from the outline layer.
 * Uses a boundary mask (from outline alpha) so anti-aliased edges block leaks
 * but tiny interior regions still fill completely.
 *
 * Performance notes:
 * - boundary mask is built once per image load and cached by caller
 * - works on a Uint32 view for fast pixel comparisons/copies
 */
export function floodFillPaint(paintData, outlineData, startX, startY, fillColor, tolerance = 32, cachedBoundary = null) {
  const { width, height } = paintData;
  const p = paintData.data;
  const o = outlineData.data;
  const x0 = Math.floor(startX);
  const y0 = Math.floor(startY);
  if (x0 < 0 || y0 < 0 || x0 >= width || y0 >= height) return { changed: false };

  const boundary = cachedBoundary || buildBoundaryMask(o, width, height);
  const idx0 = y0 * width + x0;
  // If user taps on/near an outline, find the nearest enclosed interior pixel.
  let startIdx = idx0;
  if (boundary[startIdx]) {
    startIdx = findFillSeed(idx0, boundary, p, width, height, 10);
    if (startIdx < 0) return { changed: false, reason: 'boundary' };
  }

  const s4 = startIdx * 4;
  const tr = p[s4], tg = p[s4 + 1], tb = p[s4 + 2], ta = p[s4 + 3];
  const target = [tr, tg, tb, ta];
  if (colorMatch(target, fillColor, 12)) return { changed: false, reason: 'same' };

  // Adaptive tolerance: small/tight regions and already-colored areas need
  // a bit more forgiveness for anti-aliased fringe pixels.
  const localTol = computeLocalTolerance(p, o, width, height, startIdx % width, Math.floor(startIdx / width), target);
  const tol = Math.max(tolerance, localTol);

  const fillR = fillColor[0], fillG = fillColor[1], fillB = fillColor[2], fillA = fillColor[3];
  // Typed stack (x,y pairs) for performance.
  const stack = new Int32Array(width * height * 2);
  let sp = 0;
  stack[sp++] = startIdx % width;
  stack[sp++] = Math.floor(startIdx / width);
  const visited = new Uint8Array(width * height);
  // work on a copy so we can abort safely on runaway fills
  const out = new Uint8ClampedArray(p);
  const maxPixels = Math.floor(width * height * 0.6);

  const matches = (i4) => {
    const vi = i4 >> 2;
    if (boundary[vi]) return false;
    return Math.abs(p[i4] - tr) <= tol &&
           Math.abs(p[i4 + 1] - tg) <= tol &&
           Math.abs(p[i4 + 2] - tb) <= tol &&
           Math.abs(p[i4 + 3] - ta) <= tol;
  };

  let changed = 0;
  let minX = width, minY = height, maxX = 0, maxY = 0;
  while (sp > 0) {
    const y = stack[--sp];
    const x = stack[--sp];
    let lx = x;
    let li = (y * width + x) * 4;
    // move left to span start
    while (lx >= 0 && !visited[y * width + lx] && matches(li)) {
      lx--;
      li -= 4;
    }
    lx++;
    li += 4;
    let spanAbove = false;
    let spanBelow = false;
    const rowOffset = y * width;
    while (lx < width) {
      const vi = rowOffset + lx;
      if (visited[vi] || !matches(li)) break;
      visited[vi] = 1;
      out[li] = fillR;
      out[li + 1] = fillG;
      out[li + 2] = fillB;
      out[li + 3] = fillA;
      changed++;
      if (lx < minX) minX = lx; if (lx > maxX) maxX = lx;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
      if (changed > maxPixels) {
        return { changed: false, reason: 'too-large' };
      }

      if (y > 0) {
        const up = vi - width;
        if (!visited[up] && !boundary[up] && matches(li - width * 4)) {
          if (!spanAbove) { stack[sp++] = lx; stack[sp++] = y - 1; spanAbove = true; }
        } else {
          spanAbove = false;
        }
      }
      if (y < height - 1) {
        const down = vi + width;
        if (!visited[down] && !boundary[down] && matches(li + width * 4)) {
          if (!spanBelow) { stack[sp++] = lx; stack[sp++] = y + 1; spanBelow = true; }
        } else {
          spanBelow = false;
        }
      }
      lx++;
      li += 4;
    }
  }
  if (changed === 0) return { changed: false };

  // Edge-aware pass: fill fringe/anti-aliased outline pixels bordering the filled
  // region so tiny sections look completely coloured. The outline canvas on top
  // still renders the dark stroke crisply, so we only modify the paint layer.
  const pad = 2;
  let bx0 = Math.max(0, minX - pad);
  let by0 = Math.max(0, minY - pad);
  let bx1 = Math.min(width - 1, maxX + pad);
  let by1 = Math.min(height - 1, maxY + pad);
  for (let pass = 0; pass < 2; pass++) {
    const added = [];
    for (let y = by0; y <= by1; y++) {
      for (let x = bx0; x <= bx1; x++) {
        const vi = y * width + x;
        if (visited[vi]) continue;
        const i4 = vi * 4;
        const oa = o[i4 + 3];
        if (oa === 0) continue; // no outline ink here
        // Keep very strong core outline pixels untouched in paint; fringe gets filled.
        if (oa > 235) continue;
        // Must be adjacent to a filled pixel.
        let nearFilled = false;
        for (let dy = -1; dy <= 1 && !nearFilled; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue;
            const nx = x + dx, ny = y + dy;
            if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
            const nvi = ny * width + nx;
            if (visited[nvi]) { nearFilled = true; break; }
          }
        }
        if (!nearFilled) continue;
        out[i4] = fillR;
        out[i4 + 1] = fillG;
        out[i4 + 2] = fillB;
        out[i4 + 3] = 255;
        added.push(vi);
      }
    }
    for (let i = 0; i < added.length; i++) visited[added[i]] = 2;
    if (added.length === 0) break;
  }

  paintData.data.set(out);
  return { changed: true, pixels: changed };
}

export function buildBoundaryMask(o, width, height) {
  const n = width * height;
  const mask = new Uint8Array(n);
  // Mark outline pixels as boundaries.
  // Alpha is proportional to ink strength (set during outline processing).
  // Low threshold catches anti-aliased fringe to prevent leaks; interior pixels
  // remain alpha=0 so tiny regions are still fillable.
  for (let i = 0, p = 0; i < o.length; i += 4, p++) {
    const a = o[i + 3];
    if (a >= 28) mask[p] = 1;
  }
  // Seal 1px diagonal gaps: if a pixel is open but forms a diagonal pinch
  // between two boundary pixels (with the other diagonal open), close it.
  // This prevents leaks through anti-aliased corners without closing real regions.
  const sealed = new Uint8Array(mask);
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const p = y * width + x;
      if (mask[p]) continue;
      const tl = mask[p - width - 1];
      const tr = mask[p - width + 1];
      const bl = mask[p + width - 1];
      const br = mask[p + width + 1];
      if ((tl && br && !tr && !bl) || (tr && bl && !tl && !br)) {
        // only seal if it looks like a line corner (nearby strong ink)
        let strong = 0;
        const nbs = [p - 1, p + 1, p - width, p + width, p - width - 1, p - width + 1, p + width - 1, p + width + 1];
        for (let k = 0; k < nbs.length; k++) if (mask[nbs[k]]) strong++;
        if (strong >= 2) sealed[p] = 1;
      }
    }
  }
  return sealed;
}

function findFillSeed(startIdx, boundary, p, width, height, radius) {
  if (!boundary[startIdx]) return startIdx;
  const sx = startIdx % width;
  const sy = Math.floor(startIdx / width);
  // Spiral/ring search outward for the nearest non-boundary pixel.
  for (let r = 1; r <= radius; r++) {
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        if (Math.abs(dx) !== r && Math.abs(dy) !== r) continue;
        const x = sx + dx, y = sy + dy;
        if (x < 0 || y < 0 || x >= width || y >= height) continue;
        const idx = y * width + x;
        if (!boundary[idx]) return idx;
      }
    }
  }
  return -1;
}

function computeLocalTolerance(p, o, width, height, x, y, target) {
  // Sample neighborhood to adapt tolerance. Small/edge-heavy areas get a bit more.
  const r = 3;
  let n = 0, sum = 0, sumSq = 0, boundaryNear = 0;
  for (let dy = -r; dy <= r; dy++) {
    for (let dx = -r; dx <= r; dx++) {
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
      const i4 = (ny * width + nx) * 4;
      const dr = p[i4] - target[0];
      const dg = p[i4 + 1] - target[1];
      const db = p[i4 + 2] - target[2];
      const dist = Math.abs(dr) + Math.abs(dg) + Math.abs(db);
      sum += dist; sumSq += dist * dist; n++;
      if (o[i4 + 3] >= 35) boundaryNear++;
    }
  }
  if (n === 0) return 32;
  const mean = sum / n;
  const variance = Math.max(0, sumSq / n - mean * mean);
  const std = Math.sqrt(variance);
  // Base 28, add for local variation and proximity to anti-aliased edges.
  let tol = 28 + Math.min(24, std * 0.6) + Math.min(16, boundaryNear * 1.2);
  // If target is very bright (unfilled white), keep moderate tolerance.
  const bright = (target[0] + target[1] + target[2]) / 3;
  if (bright > 245) tol = Math.max(tol, 30);
  return Math.round(Math.min(56, Math.max(28, tol)));
}

function colorMatch(a, b, tol) {
  return Math.abs(a[0] - b[0]) <= tol &&
         Math.abs(a[1] - b[1]) <= tol &&
         Math.abs(a[2] - b[2]) <= tol &&
         Math.abs((a[3] ?? 255) - (b[3] ?? 255)) <= tol;
}

export function hexToRgba(hex) {
  const h = hex.replace('#', '').trim();
  const full = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
  const n = parseInt(full, 16);
  if (Number.isNaN(n)) return [0, 0, 0, 255];
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255, 255];
}
