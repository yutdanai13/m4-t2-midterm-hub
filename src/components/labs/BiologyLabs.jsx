import React, { useMemo, useState } from 'react';

const CODON_TABLE = {
  AUG: 'Met (เริ่ม)', UUU: 'Phe', UUC: 'Phe', UUA: 'Leu', UUG: 'Leu',
  UCU: 'Ser', UCC: 'Ser', UCA: 'Ser', UCG: 'Ser', UAU: 'Tyr', UAC: 'Tyr',
  UAA: 'STOP', UAG: 'STOP', UGA: 'STOP', UGU: 'Cys', UGC: 'Cys', UGG: 'Trp',
  CUU: 'Leu', CUC: 'Leu', CUA: 'Leu', CUG: 'Leu', CCU: 'Pro', CCC: 'Pro', CCA: 'Pro', CCG: 'Pro',
  CAU: 'His', CAC: 'His', CAA: 'Gln', CAG: 'Gln', CGU: 'Arg', CGC: 'Arg', CGA: 'Arg', CGG: 'Arg',
  AUU: 'Ile', AUC: 'Ile', AUA: 'Ile', ACU: 'Thr', ACC: 'Thr', ACA: 'Thr', ACG: 'Thr',
  AAU: 'Asn', AAC: 'Asn', AAA: 'Lys', AAG: 'Lys', AGU: 'Ser', AGC: 'Ser', AGA: 'Arg', AGG: 'Arg',
  GUU: 'Val', GUC: 'Val', GUA: 'Val', GUG: 'Val', GCU: 'Ala', GCC: 'Ala', GCA: 'Ala', GCG: 'Ala',
  GAU: 'Asp', GAC: 'Asp', GAA: 'Glu', GAG: 'Glu', GGU: 'Gly', GGC: 'Gly', GGA: 'Gly', GGG: 'Gly',
};

const COMP_RNA = { A: 'U', T: 'A', G: 'C', C: 'G' };

// 1. DNA -> mRNA -> Protein & Mutation Simulator
export function BioDnaLab() {
  const [template, setTemplate] = useState('TACGGACTTCAAATT');
  const [note, setNote] = useState('ลำดับปกติ (Normal): อ่าน DNA แม่แบบ 3′→5′');

  const clean = template.toUpperCase().replace(/[^ATGC]/g, '').slice(0, 18);
  const mrna = clean
    .split('')
    .map((b) => COMP_RNA[b] || '')
    .join('');

  const codons = useMemo(() => {
    const out = [];
    let stopped = false;
    for (let i = 0; i + 2 < mrna.length; i += 3) {
      const c = mrna.slice(i, i + 3);
      const aa = CODON_TABLE[c] || '?';
      out.push({ codon: c, aa, stopped });
      if (aa === 'STOP') stopped = true;
    }
    return out;
  }, [mrna]);

  const applyPreset = (seq, desc) => {
    setTemplate(seq);
    setNote(desc);
  };

  return (
    <div>
      <h3 className="lab-title">เครื่องจำลอง Central Dogma & Mutation</h3>
      <p className="lab-desc">ลองกดปุ่มจำลองมิวเทชัน หรือพิมพ์เบส A, T, G, C เพื่อดูการถอดและแปลรหัสทันที</p>

      <div className="lab-pill-group">
        <button
          className="lab-pill active"
          onClick={() => applyPreset('TACGGACTTCAAATT', 'ปกติ: AUG-CCU-GAA-GUU-UAA (ได้ 4 กรดอะมิโน)')}
        >
          ปกติ (Normal)
        </button>
        <button
          className="lab-pill"
          onClick={() => applyPreset('TACGGACTTACTATT', 'Nonsense Mutation! เปลี่ยน CAA→ACT เกิด UGA (STOP) ก่อนกำหนด')}
        >
          จำลอง Nonsense
        </button>
        <button
          className="lab-pill"
          onClick={() => applyPreset('TACGACTTCAAATT', 'Deletion 1 เบส! เกิด Frameshift กรดอะมิโนด้านหลังเพี้ยนหมด')}
        >
          จำลอง Frameshift
        </button>
      </div>

      <div style={{ marginBottom: 10 }}>
        <div className="slider-label-row">
          <span>DNA แม่แบบ (3′ → 5′)</span>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>พิมพ์ A/T/G/C ได้</span>
        </div>
        <input
          className="soft-input"
          value={template}
          onChange={(e) => {
            setTemplate(e.target.value.toUpperCase().replace(/[^ATGC]/g, '').slice(0, 18));
            setNote('กำลังถอดรหัสจากลำดับเบสที่พิมพ์เอง');
          }}
        />
      </div>

      <div className="lab-canvas-box" style={{ padding: 12 }}>
        <div style={{ fontSize: '0.78rem', color: 'var(--primary)', fontWeight: 700, marginBottom: 8 }}>
          {note}
        </div>
        <div style={{ fontSize: '0.82rem', marginBottom: 8, wordBreak: 'break-all' }}>
          <b>mRNA (5′→3′): </b>
          <span style={{ fontFamily: 'monospace', fontWeight: 700 }}>
            {codons.map((c) => c.codon).join(' - ') || '(ใส่เบสอย่างน้อย 3 ตัว)'}
          </span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {codons.map((c, idx) => (
            <div
              key={idx}
              style={{
                padding: '6px 10px',
                borderRadius: 12,
                background:
                  c.aa === 'STOP'
                    ? 'var(--danger-soft)'
                    : c.stopped
                    ? 'var(--bg-elev)'
                    : 'var(--success-soft)',
                color:
                  c.aa === 'STOP'
                    ? 'var(--danger)'
                    : c.stopped
                    ? 'var(--text-muted)'
                    : 'var(--success)',
                opacity: c.stopped ? 0.55 : 1,
                fontSize: '0.78rem',
                fontWeight: 700,
                textAlign: 'center',
              }}
            >
              <div>{c.codon}</div>
              <div style={{ fontSize: '0.72rem' }}>{c.stopped ? '(ไม่แปลต่อ)' : c.aa}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// 2. Punnett Square & ABO / X-linked Simulator
const GEN_MODES = {
  mendel: {
    label: 'กฎเมนเดล (สูง/เตี้ย)',
    options: [
      { label: 'TT (สูงแท้)', gametes: ['T', 'T'] },
      { label: 'Tt (สูงพันทาง)', gametes: ['T', 't'] },
      { label: 'tt (เตี้ย)', gametes: ['t', 't'] },
    ],
    pheno: (a, b) => {
      const g = [a, b].sort().join('');
      return { geno: g, pheno: g.includes('T') ? 'ต้นสูง (เด่น)' : 'ต้นเตี้ย (ด้อย)' };
    },
  },
  incomplete: {
    label: 'ข่มไม่สมบูรณ์ (ดอกสี)',
    options: [
      { label: 'RR (แดง)', gametes: ['R', 'R'] },
      { label: 'RW (ชมพู)', gametes: ['R', 'W'] },
      { label: 'WW (ขาว)', gametes: ['W', 'W'] },
    ],
    pheno: (a, b) => {
      const g = [a, b].sort().join('');
      return {
        geno: g,
        pheno: g === 'RR' ? 'สีแดง' : g === 'WW' ? 'สีขาว' : 'สีชมพู (กึ่งกลาง)',
      };
    },
  },
  abo: {
    label: 'หมู่เลือด ABO',
    options: [
      { label: 'Iᴬi (หมู่ A พันทาง)', gametes: ['Iᴬ', 'i'] },
      { label: 'Iᴮi (หมู่ B พันทาง)', gametes: ['Iᴮ', 'i'] },
      { label: 'IᴬIᴮ (หมู่ AB)', gametes: ['Iᴬ', 'Iᴮ'] },
      { label: 'ii (หมู่ O)', gametes: ['i', 'i'] },
    ],
    pheno: (a, b) => {
      const pair = [a, b].sort().join('');
      if (pair === 'IᴬIᴮ') return { geno: 'IᴬIᴮ', pheno: 'หมู่ AB' };
      if (pair === 'ii') return { geno: 'ii', pheno: 'หมู่ O' };
      if (pair.includes('Iᴬ')) return { geno: pair, pheno: 'หมู่ A' };
      return { geno: pair, pheno: 'หมู่ B' };
    },
  },
  xlinked: {
    label: 'ตาบอดสี (X-linked)',
    p1Options: [
      { label: 'พ่อปกติ (XᶜY)', gametes: ['Xᶜ', 'Y'] },
      { label: 'พ่อตาบอดสี (X*Y)', gametes: ['X*', 'Y'] },
    ],
    p2Options: [
      { label: 'แม่ปกติแท้ (XᶜXᶜ)', gametes: ['Xᶜ', 'Xᶜ'] },
      { label: 'แม่พาหะ (XᶜX*)', gametes: ['Xᶜ', 'X*'] },
      { label: 'แม่ตาบอดสี (X*X*)', gametes: ['X*', 'X*'] },
    ],
    pheno: (a, b) => {
      const arr = [a, b];
      if (arr.includes('Y')) {
        const x = arr.find((v) => v !== 'Y');
        return { geno: `${x}Y`, pheno: x === 'X*' ? 'ชายตาบอดสี' : 'ชายปกติ' };
      }
      if (a === 'X*' && b === 'X*') return { geno: 'X*X*', pheno: 'หญิงตาบอดสี' };
      if (a === 'X*' || b === 'X*') return { geno: 'XᶜX*', pheno: 'หญิงพาหะ' };
      return { geno: 'XᶜXᶜ', pheno: 'หญิงปกติ' };
    },
  },
};

export function BioGeneticsLab() {
  const [mode, setMode] = useState('abo');
  const [p1Idx, setP1Idx] = useState(0);
  const [p2Idx, setP2Idx] = useState(1);

  const cfg = GEN_MODES[mode];
  const p1List = cfg.p1Options || cfg.options;
  const p2List = cfg.p2Options || cfg.options;
  const p1 = p1List[Math.min(p1Idx, p1List.length - 1)];
  const p2 = p2List[Math.min(p2Idx, p2List.length - 1)];

  const cells = [];
  const counts = {};
  p1.gametes.forEach((g1) => {
    p2.gametes.forEach((g2) => {
      const res = cfg.pheno(g1, g2);
      cells.push(res);
      counts[res.pheno] = (counts[res.pheno] || 0) + 1;
    });
  });

  return (
    <div>
      <h3 className="lab-title">ตารางพันเนตต์อัตโนมัติ (Punnett Square Lab)</h3>
      <p className="lab-desc">เลือกโหมดและจีโนไทป์พ่อ-แม่ คำนวณอัตราส่วนฟีโนไทป์ลูกเป็น % ทันที</p>

      <div className="lab-pill-group">
        {Object.entries(GEN_MODES).map(([k, v]) => (
          <button
            key={k}
            className={`lab-pill ${mode === k ? 'active' : ''}`}
            onClick={() => {
              setMode(k);
              setP1Idx(0);
              setP2Idx(1);
            }}
          >
            {v.label}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 10 }}>
        <div>
          <div style={{ fontSize: '0.76rem', color: 'var(--text-sub)', marginBottom: 4 }}>พ่อ (Parent 1)</div>
          <select
            className="soft-input"
            style={{ padding: '8px 10px', fontSize: '0.84rem' }}
            value={Math.min(p1Idx, p1List.length - 1)}
            onChange={(e) => setP1Idx(+e.target.value)}
          >
            {p1List.map((o, i) => (
              <option key={i} value={i}>{o.label}</option>
            ))}
          </select>
        </div>
        <div>
          <div style={{ fontSize: '0.76rem', color: 'var(--text-sub)', marginBottom: 4 }}>แม่ (Parent 2)</div>
          <select
            className="soft-input"
            style={{ padding: '8px 10px', fontSize: '0.84rem' }}
            value={Math.min(p2Idx, p2List.length - 1)}
            onChange={(e) => setP2Idx(+e.target.value)}
          >
            {p2List.map((o, i) => (
              <option key={i} value={i}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="lab-canvas-box" style={{ padding: 12 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '48px 1fr 1fr', gap: 6, textAlign: 'center' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, alignSelf: 'center' }}>×</div>
          {p2.gametes.map((g, i) => (
            <div key={i} className="chip primary" style={{ justifyContent: 'center' }}>{g}</div>
          ))}
          {p1.gametes.map((g1, r) => (
            <React.Fragment key={r}>
              <div className="chip warning" style={{ justifyContent: 'center' }}>{g1}</div>
              {p2.gametes.map((g2, c) => {
                const cell = cells[r * 2 + c];
                return (
                  <div
                    key={c}
                    style={{
                      background: 'var(--bg-elev)',
                      borderRadius: 14,
                      padding: '10px 6px',
                      border: '1px solid var(--border)',
                    }}
                  >
                    <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{cell.geno}</div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-sub)' }}>{cell.pheno}</div>
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="pill-row">
        {Object.entries(counts).map(([ph, n]) => (
          <span key={ph} className="chip success">
            {ph}: {(n / 4) * 100}%
          </span>
        ))}
      </div>
    </div>
  );
}
