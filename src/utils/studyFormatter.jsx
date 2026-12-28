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
          const isPunctNext = nextCh === ',' || nextCh === ':' || nextCh === '：';
          const prevSlice = chunk.slice(Math.max(0, i - 6), i);
          const isClassifierNum =
            /\d/.test(nextCh) &&
            /(?:ที่|ข้อ|บท|บาท|วรรค|ขั้น|แบบ|กรณี|กลุ่ม|ปี|เดือน|วัน|รุ่น|ครั้ง|เลข|หน้า|หมวด|มาตรา)$/.test(
              prevSlice
            );
          const dist = Math.abs(i - target);
          if (i < subStart + 225) {
            if (!isNonEnumParen && !isPunctNext && !isClassifierNum) {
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
            if (!isNonEnumParen && !isPunctNext && !isClassifierNum) {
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

/**
 * Converts a single raw lesson.body paragraph into a structured scannable concept card
 * while preserving academic text intact.
 */
export function parseConceptCard(rawText, idx = 0) {
  const clean = typeof rawText === 'string' ? rawText.trim() : '';
  if (!clean) {
    return {
      kicker: `ประเด็นที่ ${idx + 1}`,
      title: '',
      intro: '',
      enumItems: [],
      lead: '',
      bullets: [],
    };
  }

  let kicker = `ประเด็นที่ ${idx + 1}`;
  let title = '';
  let body = clean;

  // Step A: Extract colon lead or semantic kicker
  const colonSplit = splitColonLead(clean, 58);
  if (colonSplit) {
    // Only treat as heading if the rest doesn't start immediately with a numbered item
    title = colonSplit.lead;
    kicker = `ประเด็นที่ ${idx + 1}`;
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
      bullets: [],
    };
  }

  // Step C: Split long prose into crisp lead + bullet points
  const chunks = splitLongProse(body);
  return {
    kicker,
    title,
    intro: '',
    enumItems: [],
    lead: chunks[0] || '',
    bullets: chunks.slice(1),
  };
}

/**
 * Deterministically builds ordered Story / Step Cards for any lesson.
 */
export function buildLessonSlides(lesson) {
  if (!lesson) return [];
  const slides = [];
  const body = Array.isArray(lesson.body) ? lesson.body.filter(Boolean) : [];
  const splitAt = body.length >= 4 ? 2 : body.length >= 2 ? 1 : body.length;
  const firstHalf = body.slice(0, splitAt);
  const secondHalf = body.slice(splitAt);

  if (firstHalf.length > 0 || lesson.keyBoxes?.length) {
    slides.push({
      id: 'concept-1',
      shortLabel: 'แก่น 1',
      title: 'แก่นสำคัญ & สูตรหลัก',
      icon: 'sparkles',
      paragraphs: firstHalf,
      startIdx: 0,
      keyBoxes: lesson.keyBoxes || [],
    });
  }

  if (secondHalf.length > 0) {
    slides.push({
      id: 'concept-2',
      shortLabel: 'แก่น 2',
      title: 'เจาะลึกประเด็นต่อยอด',
      icon: 'layers',
      paragraphs: secondHalf,
      startIdx: firstHalf.length,
    });
  }

  const hasTerms = lesson.keyTerms?.length > 0;
  const hasTable = Boolean(lesson.miniTable);
  if (hasTerms || hasTable) {
    slides.push({
      id: 'terms',
      shortLabel: hasTerms && hasTable ? 'ศัพท์/ตาราง' : hasTable ? 'ตาราง' : 'ศัพท์',
      title: hasTerms && hasTable ? 'คำศัพท์สำคัญ & ตารางเทียบ' : hasTable ? 'ตารางเปรียบเทียบ' : 'นิยาม & คำสำคัญ',
      icon: 'book',
      keyTerms: lesson.keyTerms || [],
      miniTable: lesson.miniTable || null,
    });
  }

  slides.push({
    id: 'lab',
    shortLabel: 'Lab',
    title: 'ทดลองเล่นให้เห็นภาพจริง',
    icon: 'sliders',
  });

  const hasSteps = Boolean(lesson.stepGuide);
  const hasExamples = lesson.workedExamples?.length > 0;
  if (hasSteps || hasExamples) {
    slides.push({
      id: 'examples',
      shortLabel: 'โจทย์',
      title: hasSteps && hasExamples ? 'วิธีคิดเป็นขั้น & ตัวอย่างโจทย์' : hasSteps ? 'ขั้นตอนวิธีคิด' : 'ตัวอย่างโจทย์พร้อมวิธีทำ',
      icon: 'pen',
      stepGuide: lesson.stepGuide || null,
      workedExamples: lesson.workedExamples || [],
    });
  }

  if (lesson.pitfall) {
    slides.push({
      id: 'pitfall',
      shortLabel: 'จุดหลอก',
      title: 'จุดหลอกออกสอบ & สรุปจบ',
      icon: 'alert',
      pitfall: lesson.pitfall,
    });
  }

  return slides;
}
