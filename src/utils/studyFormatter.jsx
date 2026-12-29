import React from 'react';

const QUOTE_RE = /("([^"\n]{2,48})"|“([^”\n]{2,48})”)/;
const EXAMPLE_PAREN_RE = /(\((?:เช่น|ตัวอย่าง)[^()]{2,75}\))/;
const EN_PAREN_RE = /(\([A-Za-z][^()]{1,60}\))/;
const ARROW_RE = /(→|↔|⇌)/;

const RICH_TOKEN_RE = new RegExp(
  `${QUOTE_RE.source}|${EXAMPLE_PAREN_RE.source}|${EN_PAREN_RE.source}|${ARROW_RE.source}`,
  'g'
);

/**
 * Tokenizes Thai/English/math text safely into highlighted React fragments
 * without using dangerouslySetInnerHTML or losing any characters.
 */
export function RichStudyText({ text }) {
  if (typeof text !== 'string' || !text) return text ?? null;

  const nodes = [];
  let lastIndex = 0;
  RICH_TOKEN_RE.lastIndex = 0;

  let match;
  while ((match = RICH_TOKEN_RE.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const full = match[0];
    if (match[1] !== undefined) {
      // Quoted key term ("..." or “...”) — preserve quotes visibly or wrap inner nicely
      nodes.push(
        <mark key={`q-${match.index}`} className="rt-quote">
          {full}
        </mark>
      );
    } else if (match[4] !== undefined) {
      nodes.push(
        <span key={`ex-${match.index}`} className="rt-example">
          {full}
        </span>
      );
    } else if (match[5] !== undefined) {
      nodes.push(
        <span key={`en-${match.index}`} className="rt-en-tag">
          {full}
        </span>
      );
    } else if (match[6] !== undefined) {
      nodes.push(
        <span key={`ar-${match.index}`} className="rt-arrow">
          {full}
        </span>
      );
    } else {
      nodes.push(full);
    }
    lastIndex = match.index + full.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

const THAI_CONNECTORS = [
  ' อย่างไรก็ตาม',
  ' นอกจากนี้',
  ' ในขณะที่',
  ' ข้อสังเกต',
  ' ส่งผลให้',
  ' ตัวอย่าง',
  ' ดังนั้น',
  ' ขณะที่',
  ' ต่อมา',
  ' ทำให้',
  ' ส่วน',
  ' โดย',
  ' แต่',
  ' ซึ่ง',
  ' เช่น ',
];

const CIRCLE_NUMS = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨'];

const ABBREV_PREFIXES = /(?:^|[\s(])(?:[\u0E00-\u0E7F.]{1,8}|V|v|Dr|Mr|Mrs|Ms|Prof|St|vs|etc|e\.g|i\.e|No|Fig)\.$|^\w\.$/;

function isSafeDotSplit(text, dotIdx) {
  if (text[dotIdx + 1] !== ' ') return false;
  const prev = text[dotIdx - 1] || '';
  if (!prev || prev === '.' || prev === ' ' || /\d/.test(prev)) return false;
  const next = text[dotIdx + 2] || '';
  if (!next || (!/[\u0E00-\u0E7F]/.test(next) && !/[A-Z]/.test(next))) return false;
  const beforeSlice = text.slice(Math.max(0, dotIdx - 16), dotIdx + 1);
  if (ABBREV_PREFIXES.test(beforeSlice)) return false;
  return true;
}

/**
 * Finds a top-level colon lead ("Lead: Rest") strictly outside parentheses/quotes
 * and not part of ratios/times like 1:2 or 09:30.
 */
function splitColonLead(text, maxPos = 58) {
  let parenDepth = 0;
  let inDoubleQuote = false;
  let inSmartQuote = false;
  const limit = Math.min(text.length, maxPos);

  for (let i = 0; i < limit; i++) {
    const ch = text[i];
    if (ch === '(') parenDepth++;
    else if (ch === ')' && parenDepth > 0) parenDepth--;
    else if (ch === '"') inDoubleQuote = !inDoubleQuote;
    else if (ch === '“') inSmartQuote = true;
    else if (ch === '”') inSmartQuote = false;
    else if (
      (ch === ':' || ch === '：') &&
      parenDepth === 0 &&
      !inDoubleQuote &&
      !inSmartQuote &&
      i >= 3
    ) {
      const prev = text[i - 1] || '';
      const next = text[i + 1] || '';
      // Skip numeric ratios/times (e.g. 1:2, 09:00) or URLs (http://)
      if (/\d/.test(prev) && /\d/.test(next)) continue;
      if (next === '/') continue;
      // Require whitespace after colon or full-width Thai colon
      if (ch === ':' && next !== ' ' && next !== '\n') continue;
      const lead = text.slice(0, i).trim();
      const rest = text.slice(i + 1).trim();
      if (lead.length >= 2 && rest.length >= 6) {
        return { lead, rest };
      }
    }
  }
  return null;
}

/**
 * Extracts sequential inline numbered lists: (1) ... (2) ... or ① ... ② ...
 * strictly outside nested parentheses and quotes.
 */
function extractInlineEnumeration(text) {
  // Helper to scan for marker sequence
  function findMarkers(kind) {
    const markers = [];
    let parenDepth = 0;
    let inDoubleQuote = false;
    let inSmartQuote = false;
    let expectedNum = 1;

    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (ch === '"') {
        inDoubleQuote = !inDoubleQuote;
        continue;
      }
      if (ch === '“') {
        inSmartQuote = true;
        continue;
      }
      if (ch === '”') {
        inSmartQuote = false;
        continue;
      }

      if (kind === 'paren' && parenDepth === 0 && !inDoubleQuote && !inSmartQuote && ch === '(') {
        const expectedStr = `(${expectedNum})`;
        if (text.startsWith(expectedStr, i)) {
          const prev = text[i - 1] || ' ';
          const next = text[i + expectedStr.length] || ' ';
          // Avoid matching math expressions like f(1) or C(2)
          if (!/[A-Za-z0-9_]/.test(prev) && (next === ' ' || /[\u0E00-\u0E7F"“]/.test(next))) {
            markers.push({ num: expectedNum, start: i, end: i + expectedStr.length });
            expectedNum++;
            i += expectedStr.length - 1;
            continue;
          }
        }
      }

      if (kind === 'half' && parenDepth === 0 && !inDoubleQuote && !inSmartQuote && /\d/.test(ch)) {
        const expectedStr = `${expectedNum})`;
        if (text.startsWith(expectedStr, i)) {
          const prev = text[i - 1] || ' ';
          const next = text[i + expectedStr.length] || ' ';
          if (
            (prev === ' ' || prev === '\n' || prev === ':' || prev === '：') &&
            (next === ' ' || /[\u0E00-\u0E7F"“]/.test(next)) &&
            !/[0-9A-Za-z_(]/.test(prev)
          ) {
            markers.push({ num: expectedNum, start: i, end: i + expectedStr.length });
            expectedNum++;
            i += expectedStr.length - 1;
            continue;
          }
        }
      }

      if (kind === 'circle' && parenDepth === 0 && !inDoubleQuote && !inSmartQuote) {
        const target = CIRCLE_NUMS[expectedNum - 1];
        if (target && ch === target) {
          markers.push({ num: expectedNum, start: i, end: i + 1 });
          expectedNum++;
          continue;
        }
      }

      if (ch === '(') parenDepth++;
      else if (ch === ')' && parenDepth > 0) parenDepth--;
    }

    return markers.length >= 2 ? markers : null;
  }

  const markers = findMarkers('paren') || findMarkers('circle') || findMarkers('half');
  if (!markers) return null;

  let intro = text.slice(0, markers[0].start).trim();
  // Tidy dangling colon only at the split edge (keeps meaning 100% intact)
  intro = intro.replace(/[:：]\s*$/, '').trim();

  const enumItems = markers.map((m, i) => {
    const rawEnd = i + 1 < markers.length ? markers[i + 1].start : text.length;
    let itemText = text.slice(m.end, rawEnd).trim();
    // Clean trailing boundary connector "และ" / "," between items (not last item)
    if (i < markers.length - 1) {
      itemText = itemText.replace(/[\s,]+$/, '').trim();
    }
    if (i === markers.length - 2) {
      itemText = itemText.replace(/\s+และ\s*$/, '').trim();
    }

    // Try extracting a short bold lead for the enum tile
    const colonSplit = splitColonLead(itemText, 46);
    if (colonSplit) {
      return { num: m.num, lead: colonSplit.lead, detail: colonSplit.rest };
    }
    const enLeadMatch = itemText.match(/^([^()"“:：]{2,34}\s*\([A-Za-z][^()]{1,36}\))\s+([\s\S]+)$/);
    if (enLeadMatch) {
      return { num: m.num, lead: enLeadMatch[1].trim(), detail: enLeadMatch[2].trim() };
    }
    return { num: m.num, lead: '', detail: itemText };
  });

  return { intro, enumItems };
}

/**
 * Splits long unlisted prose (> 175 chars) at safe Thai connectors, sentence boundaries,
 * or fallback spaces strictly outside parentheses and quotes.
 */
function splitLongProse(text) {
  if (text.length <= 175) return [text];

  const breakPoints = [];
  let parenDepth = 0;
  let inDoubleQuote = false;
  let inSmartQuote = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '(') parenDepth++;
    else if (ch === ')' && parenDepth > 0) parenDepth--;
    else if (ch === '"') inDoubleQuote = !inDoubleQuote;
    else if (ch === '“') inSmartQuote = true;
    else if (ch === '”') inSmartQuote = false;

    if (parenDepth === 0 && !inDoubleQuote && !inSmartQuote) {
      if (ch === '.' && isSafeDotSplit(text, i)) {
        breakPoints.push({ idx: i + 2, kind: 'dot' });
        continue;
      }
      for (const conn of THAI_CONNECTORS) {
        if (text.startsWith(conn, i)) {
          breakPoints.push({ idx: i + 1, kind: 'conn' });
          break;
        }
      }
    }
  }

  // Greedily pick well-spaced break points
  const chunks = [];
  let start = 0;
  for (let k = 0; k < breakPoints.length; k++) {
    const bp = breakPoints[k];
    const len = bp.idx - start;
    const rem = text.length - bp.idx;
    const minLen = bp.kind === 'dot' ? 75 : 85;
    if (len >= minLen && rem >= 55) {
      chunks.push(text.slice(start, bp.idx).trim());
      start = bp.idx;
    }
  }
  const tail = text.slice(start).trim();
  if (tail) chunks.push(tail);

  // Fallback space split if any single chunk is still > 230 chars
  const finalChunks = [];
  for (const chunk of chunks) {
    if (chunk.length <= 230) {
      finalChunks.push(chunk);
      continue;
    }
    let subStart = 0;
    while (chunk.length - subStart > 230) {
      const target = subStart + 155;
      let pDepth = 0;
      let inQ = false;
      let inSQ = false;
      let bestSpace = -1;
      let bestDist = Infinity;
      let fallbackSpace = -1;
      let fallbackDist = Infinity;

      for (let i = subStart; i < chunk.length; i++) {
        const ch = chunk[i];
        if (ch === '(') pDepth++;
        else if (ch === ')' && pDepth > 0) pDepth--;
        else if (ch === '"') inQ = !inQ;
        else if (ch === '“') inSQ = true;
        else if (ch === '”') inSQ = false;
        else if (ch === ' ' && pDepth === 0 && !inQ && !inSQ && i - subStart >= 85) {
          if (chunk.length - i < 55) break;
          const nextCh = chunk[i + 1] || '';
          const isNonEnumParen = nextCh === '(' && !/^\(\d+\)/.test(chunk.slice(i + 1));
          const prevCh = chunk[i - 1] || '';
          const isPunctPrev = prevCh === ',' || prevCh === ':' || prevCh === '：';
          const isPunctNext = nextCh === ',' || nextCh === ':' || nextCh === '：';
          const prevSlice = chunk.slice(Math.max(0, i - 8), i);
          const isIntroPrev = /(?:^|\s)(?:คือ|ได้แก่)$/.test(prevSlice);
          const isClassifierNum =
            /\d/.test(nextCh) &&
            /(?:ที่|ข้อ|บท|บาท|วรรค|ขั้น|แบบ|กรณี|กลุ่ม|ปี|เดือน|วัน|รุ่น|ครั้ง|เลข|หน้า|หมวด|มาตรา)$/.test(
              prevSlice
            );
          const dist = Math.abs(i - target);
          if (i < subStart + 225) {
            if (!isNonEnumParen && !isPunctNext && !isPunctPrev && !isIntroPrev && !isClassifierNum) {
              if (dist < bestDist) {
                bestDist = dist;
                bestSpace = i;
              }
            } else if (dist < fallbackDist) {
              fallbackDist = dist;
              fallbackSpace = i;
            }
          } else {
            // Past the preferred window (e.g. a long parenthetical block): take first safe break
            if (bestSpace !== -1) break;
            if (!isNonEnumParen && !isPunctNext && !isPunctPrev && !isIntroPrev && !isClassifierNum) {
              bestSpace = i;
              break;
            }
            if (fallbackSpace === -1) fallbackSpace = i;
          }
        }
      }

      const chosen = bestSpace !== -1 ? bestSpace : fallbackSpace;
      if (chosen === -1) break;
      finalChunks.push(chunk.slice(subStart, chosen).trim());
      subStart = chosen + 1;
    }
    const subTail = chunk.slice(subStart).trim();
    if (subTail) finalChunks.push(subTail);
  }

  // Merge tiny trailing fragment (< 42 chars) into previous chunk
  if (finalChunks.length >= 2 && finalChunks[finalChunks.length - 1].length < 42) {
    const last = finalChunks.pop();
    finalChunks[finalChunks.length - 1] = `${finalChunks[finalChunks.length - 1]} ${last}`;
  }

  return finalChunks.filter(Boolean);
}

const THAI_COMBINING_RE = /[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/;
const THAI_WIDE_RE = /[ฒณฌญฐฤฦไใโ]/;

function estimateCharWidth(ch, fontSize) {
  if (THAI_COMBINING_RE.test(ch)) return 0;
  if (/[MW@%&]/.test(ch)) return fontSize * 0.94;
  if (/[A-Z]/.test(ch)) return fontSize * 0.72;
  if (/[a-z0-9]/.test(ch)) return fontSize * 0.58;
  if (ch === ' ') return fontSize * 0.3;
  if (THAI_WIDE_RE.test(ch)) return fontSize * 0.68;
  if (/[\u0E00-\u0E7F]/.test(ch)) return fontSize * 0.6;
  return fontSize * 0.62;
}

function splitGraphemeClusters(str) {
  const clusters = [];
  for (let i = 0; i < str.length; i++) {
    let cluster = str[i];
    while (i + 1 < str.length && THAI_COMBINING_RE.test(str[i + 1])) {
      cluster += str[++i];
    }
    clusters.push(cluster);
  }
  return clusters;
}

function stripSvgGloss(text) {
  if (typeof text !== 'string') return '';
  const stripped = text
    .replace(/\s*\([^()]{4,}\)/g, '')
    .replace(/^["“]([^"”]+)["”]$/, '$1')
    .trim();
  return stripped.length >= 2 ? stripped : text.trim();
}

export function shortenLabel(text, maxChars = 24) {
  const base = stripSvgGloss(text);
  if (!base) return '';
  if (base.length <= maxChars) return base;
  let cut = maxChars;
  // Never leave a Thai combining mark orphaned or split a cluster mid-mark
  while (cut > 1 && THAI_COMBINING_RE.test(base[cut])) {
    cut--;
  }
  const slice = base.slice(0, cut);
  const lastSpace = slice.lastIndexOf(' ');
  const raw =
    lastSpace >= Math.floor(maxChars * 0.55) ? slice.slice(0, lastSpace) : slice;
  const cleaned = raw.replace(/[\s,:;—–\-→(]+$/, '').trim() || raw.trim();
  return `${cleaned}…`;
}

/**
 * Width-aware label fitter for tight SVG node boxes (handles wide Latin M/W
 * and zero-width Thai combining marks accurately without overflow).
 */
export function fitSvgLabel(text, maxPx, fontSize = 10) {
  const base = stripSvgGloss(text);
  if (!base) return '';
  const clusters = splitGraphemeClusters(base);
  const widths = clusters.map((c) => estimateCharWidth(c[0], fontSize));
  const totalWidth = widths.reduce((sum, w) => sum + w, 0);
  if (totalWidth <= maxPx) return base;

  const ellipsisW = fontSize * 0.85;
  const budget = Math.max(fontSize * 2, maxPx - ellipsisW);
  let acc = 0;
  let kept = 0;
  for (let i = 0; i < clusters.length; i++) {
    if (acc + widths[i] > budget) break;
    acc += widths[i];
    kept = i + 1;
  }
  const rawSlice = clusters.slice(0, Math.max(1, kept)).join('');
  const lastSpace = rawSlice.lastIndexOf(' ');
  const candidate =
    lastSpace >= Math.floor(rawSlice.length * 0.58)
      ? rawSlice.slice(0, lastSpace)
      : rawSlice;
  const cleaned =
    candidate.replace(/[\s,:;—–\-→(]+$/, '').trim() || candidate.trim();
  return `${cleaned}…`;
}

const TRAILING_PUNCT_OR_OP_RE = /[:：,;+\-−×÷=<>≤≥≠≈–—/→↔⇌([{“]$/;
const TRAILING_ORPHAN_THAI_RE =
  /(?:^|\s)(?:และ|หรือ|แต่|โดย|ซึ่ง|ที่|ของ|ใน|กับ|เป็น|คือ|จะ|ให้|เพื่อ|จาก|ถึง|ว่า|เมื่อ|ถ้า|หาก|จึง|ก็|ไม่|ได้|แล้ว|ได้แก่|เช่น|ดังเช่น|ตัวอย่างเช่น|ประกอบด้วย|แบ่งเป็น|แบ่งออกเป็น|เรียกว่า|หมายถึง|สมมติ|มวล|แรง|ค่า|มุม|จุด|เส้นตรง|สมาชิก|ตั้งแต่|ประมาณ|เท่ากับ|มี)$/;
const LEADING_PUNCT_OR_OP_RE = /^[,.:：;+\-−×÷=<>≤≥≠≈–—/→↔⇌)\]}]/;

function hasBalancedDelimiters(str) {
  // Ignore leading list marker like "1) " or "2) " at start of paragraph
  const normalized = str.replace(/^\d+\)\s*/, '');
  let parenDepth = 0;
  let bracketDepth = 0;
  let inQ = false;
  let smartQ = 0;
  for (let i = 0; i < normalized.length; i++) {
    const ch = normalized[i];
    if (ch === '(') parenDepth++;
    else if (ch === ')') {
      if (parenDepth === 0) return false;
      parenDepth--;
    } else if (ch === '[') bracketDepth++;
    else if (ch === ']') {
      if (bracketDepth === 0) return false;
      bracketDepth--;
    } else if (ch === '"') inQ = !inQ;
    else if (ch === '“') smartQ++;
    else if (ch === '”') {
      if (smartQ === 0) return false;
      smartQ--;
    }
  }
  return parenDepth === 0 && bracketDepth === 0 && !inQ && smartQ === 0;
}

function isCleanLeadCut(text, cutIdx, isStrongBoundary) {
  const left = text.slice(0, cutIdx).trim();
  const right = text.slice(cutIdx).trim();
  if (left.length < 45 || right.length < 30) return false;
  if (!hasBalancedDelimiters(left)) return false;
  if (TRAILING_PUNCT_OR_OP_RE.test(left)) return false;
  if (TRAILING_ORPHAN_THAI_RE.test(left)) return false;
  if (LEADING_PUNCT_OR_OP_RE.test(right)) return false;
  if (right[0] === '(' && !/^\(\d+\)/.test(right)) return false;

  if (!isStrongBoundary) {
    // Avoid splitting between a number and its unit/classifier or operator (e.g. "3" + "แบบ", "0" + "≤")
    if (/\d$/.test(left)) return false;
    // Avoid leaving a trailing single-character variable/token (e.g. "สมาชิก y", "เส้นตรง L")
    if (/(?:^|\s)\S$/.test(left)) return false;
    // Avoid starting overflow with a bare digit or standalone 1-letter math variable (e.g. "m ฐานกว้าง")
    if (/^\d/.test(right) || /^[A-Za-zα-ωΑ-Ω](?:\s|$)/.test(right)) return false;
  }
  return true;
}

function buildCompactLead(text) {
  if (!text || text.length <= 145) {
    return { shortLead: text || '', overflowText: '' };
  }
  // Find a clean cut around 62..165 chars strictly outside parens/brackets/quotes
  let parenDepth = 0;
  let bracketDepth = 0;
  let inQ = false;
  let inSQ = false;
  let bestCut = -1;
  let bestScore = Infinity;

  for (let i = 0; i < Math.min(text.length, 165); i++) {
    const ch = text[i];
    if (ch === '(') parenDepth++;
    else if (ch === ')' && parenDepth > 0) parenDepth--;
    else if (ch === '[') bracketDepth++;
    else if (ch === ']' && bracketDepth > 0) bracketDepth--;
    else if (ch === '"') inQ = !inQ;
    else if (ch === '“') inSQ = true;
    else if (ch === '”') inSQ = false;
    if (parenDepth !== 0 || bracketDepth !== 0 || inQ || inSQ || i < 62) continue;

    if (ch === '.' && isSafeDotSplit(text, i) && isCleanLeadCut(text, i + 2, true)) {
      bestCut = i + 2;
      break;
    }
    for (const conn of THAI_CONNECTORS) {
      if (text.startsWith(conn, i) && isCleanLeadCut(text, i + 1, true)) {
        const dist = Math.abs(i - 115);
        if (dist < bestScore) {
          bestScore = dist;
          bestCut = i + 1;
        }
        break;
      }
    }
    if (ch === ' ' && bestScore > 80 && i >= 80 && i <= 145) {
      if (isCleanLeadCut(text, i + 1, false)) {
        const dist = Math.abs(i - 120) + 40;
        if (dist < bestScore) {
          bestScore = dist;
          bestCut = i + 1;
        }
      }
    }
  }

  if (bestCut === -1 || text.length - bestCut < 30) {
    return { shortLead: text, overflowText: '' };
  }
  return {
    shortLead: text.slice(0, bestCut).trim(),
    overflowText: text.slice(bestCut).trim(),
  };
}

/**
 * Converts a single raw lesson.body paragraph into a structured scannable concept card
 * while preserving academic text intact.
 */
export function parseConceptCard(rawText, idx = 0) {
  const clean = typeof rawText === 'string' ? rawText.trim() : '';
  if (!clean) {
    return {
      kicker: `เรื่องที่ ${idx + 1}`,
      title: '',
      intro: '',
      enumItems: [],
      lead: '',
      shortLead: '',
      bullets: [],
    };
  }

  let kicker = `เรื่องที่ ${idx + 1}`;
  let title = '';
  let body = clean;

  // Step A: Extract colon lead or semantic kicker
  const colonSplit = splitColonLead(clean, 58);
  if (colonSplit) {
    title = colonSplit.lead;
    kicker = `เรื่องที่ ${idx + 1}`;
    body = colonSplit.rest;
  } else {
    const defOpener = clean.match(
      /^([^"“:：]{3,42}\s*\([A-Za-z][^()]{1,38}\))\s*(?:คือ|เป็น|หมายถึง|แบ่งเป็น|เกิดจาก|ใช้)/
    );
    if (defOpener) {
      kicker = defOpener[1].trim();
    } else {
      const qMatch = clean.match(/(?:"([^"\n]{2,32})"|“([^”\n]{2,32})”)/);
      if (qMatch) {
        kicker = (qMatch[1] || qMatch[2]).trim();
      }
    }
  }

  // Step B: Detect inline numbered enumerations (1) ... (2) ...
  const enumParsed = extractInlineEnumeration(body);
  if (enumParsed) {
    return {
      kicker,
      title,
      intro: enumParsed.intro,
      enumItems: enumParsed.enumItems,
      lead: '',
      shortLead: enumParsed.intro,
      bullets: [],
    };
  }

  // Step C: Split long prose into crisp lead + bullet points
  const chunks = splitLongProse(body);
  const firstChunk = chunks[0] || '';
  const { shortLead, overflowText } = buildCompactLead(firstChunk);
  const extraBullets = overflowText
    ? [overflowText, ...chunks.slice(1)]
    : chunks.slice(1);

  return {
    kicker,
    title,
    intro: '',
    enumItems: [],
    lead: firstChunk,
    shortLead,
    bullets: extraBullets,
  };
}

/**
 * Deterministically builds 4 visual-interleaved Story Cards so EVERY card
 * pairs short text with a visual diagram, Interactive Lab, or practice widget.
 */
export function buildLessonSlides(lesson) {
  if (!lesson) return [];
  const body = Array.isArray(lesson.body) ? lesson.body.filter(Boolean) : [];
  const slides = [
    {
      id: 'visual-intro',
      shortLabel: 'ภาพรวม',
      title: 'ภาพรวมสั้น & แผนภาพหัวใจ',
      icon: 'sparkles',
      paragraphs: body.slice(0, 1),
      startIdx: 0,
      keyBoxes: lesson.keyBoxes || [],
      keyTerms: lesson.keyTerms || [],
    },
    {
      id: 'lab',
      shortLabel: 'เล่น Lab',
      title: 'ทดลองเล่นให้เห็นภาพจริง',
      icon: 'sliders',
      paragraphs: body.slice(1, 2),
      startIdx: 1,
    },
    {
      id: 'visual-deep',
      shortLabel: 'แผนภาพ/ตาราง',
      title: 'ดูภาพเข้าใจไว & ตารางเทียบ',
      icon: 'layers',
      paragraphs: body.slice(2),
      startIdx: 2,
      miniTable: lesson.miniTable || null,
      stepGuide: lesson.stepGuide || null,
    },
    {
      id: 'practice',
      shortLabel: 'โจทย์/จุดหลอก',
      title: 'ฝึกโจทย์ & ระวังจุดหลอกออกสอบ',
      icon: 'pen',
      workedExamples: lesson.workedExamples || [],
      pitfall: lesson.pitfall || '',
    },
  ];

  return slides;
}

