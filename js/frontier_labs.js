// Pure-JS In-Browser SQL Engine, Auto-Charting, Fuzzy Entity Matcher, ETL Stepper, Risk Curve & Client-Side XLSX Exporter

import { escapeHtml, sanitizeCsvCell } from './security_utils.js?v=17';

const TABLES = {
  ga4_sessions: [
    { event_date: '2026-01-12', device: 'desktop', source: 'organic', sessions: 14200, purchases: 6946, avg_rev: 74.2 },
    { event_date: '2026-01-12', device: 'desktop', source: 'paid_search', sessions: 10820, purchases: 5291, avg_rev: 68.5 },
    { event_date: '2026-01-13', device: 'desktop', source: 'direct', sessions: 6400, purchases: 3132, avg_rev: 81.0 },
    { event_date: '2026-01-12', device: 'mobile', source: 'organic', sessions: 12900, purchases: 1165, avg_rev: 52.4 },
    { event_date: '2026-01-13', device: 'mobile', source: 'paid_search', sessions: 10180, purchases: 919, avg_rev: 49.1 },
    { event_date: '2026-01-14', device: 'mobile', source: 'direct', sessions: 5500, purchases: 497, avg_rev: 55.8 },
  ],
  banking_alm: [
    { bank_id: 'B01', tier: 'Retail_CASA', region: 'West', banks: 28, nim_bps: 59.45, deposit_beta: 0.25 },
    { bank_id: 'B02', tier: 'Retail_CASA', region: 'East', banks: 22, nim_bps: 52.10, deposit_beta: 0.27 },
    { bank_id: 'B03', tier: 'Wholesale', region: 'West', banks: 18, nim_bps: -25.93, deposit_beta: 0.78 },
    { bank_id: 'B04', tier: 'Wholesale', region: 'North', banks: 12, nim_bps: -21.40, deposit_beta: 0.74 },
  ],
  mis_orders: [
    { region: 'UK', layout: 'Layout_A_CSV', orders: 794, gross_gbp: 205941, net_gbp: 194390 },
    { region: 'Europe', layout: 'Layout_B_SAP', orders: 468, gross_gbp: 118575, net_gbp: 116232 },
    { region: 'Rest_of_World', layout: 'Layout_C_000', orders: 300, gross_gbp: 77868, net_gbp: 76539 },
  ],
  synthea_episodes: [
    { clinic: 'Metro_Safety_Net', age_band: '65+', eligible: 420, closed: 294, avg_cost: 4120 },
    { clinic: 'Metro_Safety_Net', age_band: '18-64', eligible: 180, closed: 162, avg_cost: 1940 },
    { clinic: 'Suburban_Health', age_band: '65+', eligible: 110, closed: 68, avg_cost: 3890 },
    { clinic: 'Suburban_Health', age_band: '18-64', eligible: 490, closed: 416, avg_cost: 1620 },
  ],
  ab_experiments: [
    { exp_id: 'CUPED_01', cohort: 'desktop', n_arm: 15984, rho_pre: 0.70, var_cut_pct: 48.8, mde_lift: 8.2 },
    { exp_id: 'CUPED_02', cohort: 'mobile', n_arm: 18420, rho_pre: 0.64, var_cut_pct: 41.0, mde_lift: 7.4 },
  ],
};

window.registerAtelierSqlTable = (name, rows) => {
  const safeName = String(name || 'user_csv').toLowerCase().replace(/[^a-z0-9_]/g, '_');
  if (Array.isArray(rows) && rows.length) {
    TABLES[safeName] = rows.slice(0, 2000);
  }
  return safeName;
};

function evalScalarExpr(expr, row) {
  const trimmed = expr.trim();
  const safeDiv = trimmed.match(/^SAFE_DIVIDE\(([^,]+),\s*([^)]+)\)$/i);
  if (safeDiv) {
    const a = Number(evalScalarExpr(safeDiv[1], row));
    const b = Number(evalScalarExpr(safeDiv[2], row));
    return b === 0 || Number.isNaN(b) ? null : Number((a / b).toFixed(4));
  }
  const rnd = trimmed.match(/^ROUND\(([^,]+),\s*(\d+)\)$/i);
  if (rnd) {
    const v = Number(evalScalarExpr(rnd[1], row));
    return Number.isNaN(v) ? null : Number(v.toFixed(parseInt(rnd[2], 10)));
  }
  if (/^\d+(?:\.\d+)?$/.test(trimmed)) return Number(trimmed);
  if (trimmed.includes('*') || trimmed.includes('+') || trimmed.includes('-')) {
    const parts = trimmed.match(/^(\w+)\s*([*+\-])\s*(\d+(?:\.\d+)?|\w+)$/);
    if (parts) {
      const l = isNaN(Number(parts[1])) ? Number(row[parts[1]] || 0) : Number(parts[1]);
      const r = isNaN(Number(parts[3])) ? Number(row[parts[3]] || 0) : Number(parts[3]);
      if (parts[2] === '*') return Number((l * r).toFixed(4));
      if (parts[2] === '+') return Number((l + r).toFixed(4));
      if (parts[2] === '-') return Number((l - r).toFixed(4));
    }
  }
  return row[trimmed];
}

function splitTopLevelCommas(str) {
  const res = [];
  let depth = 0;
  let cur = '';
  for (const ch of str) {
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) { res.push(cur.trim()); cur = ''; }
    else cur += ch;
  }
  if (cur.trim()) res.push(cur.trim());
  return res;
}

function runSingleSelect(sqlText, localCtes = {}) {
  const clean = sqlText.replace(/--.*$/gm, '').replace(/;/g, '').replace(/\s+/g, ' ').trim();
  const m = clean.match(/^SELECT\s+(.+?)\s+FROM\s+(\w+)(?:\s+(?:INNER\s+|LEFT\s+)?JOIN\s+(\w+)\s+ON\s+([\w.]+)\s*=\s*([\w.]+))?(?:\s+WHERE\s+(.+?))?(?:\s+GROUP BY\s+(.+?))?(?:\s+HAVING\s+(.+?))?(?:\s+ORDER BY\s+(.+?))?(?:\s+LIMIT\s+(\d+))?$/i);
  if (!m) {
    throw new Error('Use [WITH cte AS (...)] SELECT <cols/aggs> FROM <table> [JOIN ... ON ...] [WHERE ...] [GROUP BY ...] [HAVING ...] [ORDER BY ...] [LIMIT N]');
  }
  const [, selectPart, rawTbl, joinTbl, joinL, joinR, wherePart, groupPart, havingPart, orderPart, limitPart] = m;
  const tblKey = rawTbl.toLowerCase();
  const baseRows = localCtes[tblKey] || TABLES[tblKey];
  if (!baseRows) throw new Error(`Unknown table "${rawTbl}". Available: ${Object.keys(TABLES).join(', ')}`);

  const plan = [`Seq Scan (${rawTbl}: ${baseRows.length} rows)`];
  let fanoutWarning = '';
  let rows = baseRows.map((r) => ({ ...r }));

  if (joinTbl) {
    const jKey = joinTbl.toLowerCase();
    const rightRows = localCtes[jKey] || TABLES[jKey];
    if (!rightRows) throw new Error(`Unknown joined table "${joinTbl}".`);
    const lCol = joinL.split('.').pop();
    const rCol = joinR.split('.').pop();
    const joined = [];
    rows.forEach((lr) => {
      rightRows.forEach((rr) => {
        if (lr[lCol] !== undefined && lr[lCol] === rr[rCol]) {
          joined.push({ ...rr, ...lr });
        }
      });
    });
    if (joined.length > rows.length) {
      fanoutWarning = `1:N FAN-OUT ALERT: ${rawTbl} (${rows.length} rows) expanded to ${joined.length} rows via ${lCol}=${rCol}. Pre-aggregate in CTE!`;
    }
    plan.push(`Hash Join (${rawTbl} ⋈ ${joinTbl} ON ${lCol}=${rCol} → ${joined.length} rows)`);
    rows = joined;
  }

  let prunedRatio = 0;
  if (wherePart) {
    const conds = wherePart.split(/\s+AND\s+/i);
    const before = rows.length;
    rows = rows.filter((row) =>
      conds.every((c) => {
        const cm = c.trim().match(/^([\w.]+)\s*(=|!=|>|<|>=|<=)\s*'?([^']+)'?$/);
        if (!cm) return true;
        const [, rawCol, op, rawVal] = cm;
        const col = rawCol.split('.').pop();
        const rv = isNaN(Number(rawVal)) ? rawVal : Number(rawVal);
        const lv = row[col];
        if (op === '=') return lv == rv;
        if (op === '!=') return lv != rv;
        if (op === '>') return Number(lv) > Number(rv);
        if (op === '<') return Number(lv) < Number(rv);
        if (op === '>=') return Number(lv) >= Number(rv);
        if (op === '<=') return Number(lv) <= Number(rv);
        return true;
      })
    );
    prunedRatio = before ? Math.round(((before - rows.length) / before) * 100) : 0;
    plan.push(`Filter Pushdown (${wherePart} → pruned ${prunedRatio}%)`);
  }

  const selectCols = splitTopLevelCommas(selectPart);

  if (groupPart) {
    const gKeys = groupPart.split(',').map((g) => g.trim());
    const groups = new Map();
    rows.forEach((r) => {
      const k = gKeys.map((g) => r[g]).join('||');
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(r);
    });
    plan.push(`Hash Aggregate (GROUP BY ${gKeys.join(', ')} → ${groups.size} buckets)`);
    rows = [...groups.values()].map((bucket) => {
      const out = {};
      selectCols.forEach((expr) => {
        const aliasMatch = expr.match(/^(.+?)\s+AS\s+(\w+)$/i);
        const rawExpr = aliasMatch ? aliasMatch[1].trim() : expr;
        const alias = aliasMatch ? aliasMatch[2].trim() : rawExpr.replace(/[^\w]/g, '_');
        const agg = rawExpr.match(/^(COUNT|SUM|AVG|MAX|MIN)\((\*|\w+)\)$/i);
        if (agg) {
          const fn = agg[1].toUpperCase();
          const col = agg[2];
          if (fn === 'COUNT') out[alias] = bucket.length;
          else if (fn === 'SUM') out[alias] = Number(bucket.reduce((a, b) => a + Number(b[col] || 0), 0).toFixed(2));
          else if (fn === 'AVG') out[alias] = Number((bucket.reduce((a, b) => a + Number(b[col] || 0), 0) / bucket.length).toFixed(2));
          else if (fn === 'MAX') out[alias] = Math.max(...bucket.map((b) => Number(b[col] || 0)));
          else if (fn === 'MIN') out[alias] = Math.min(...bucket.map((b) => Number(b[col] || 0)));
        } else {
          out[alias] = evalScalarExpr(rawExpr, bucket[0]);
        }
      });
      return out;
    });

    if (havingPart) {
      const hm = havingPart.trim().match(/^(\w+)\s*(=|!=|>|<|>=|<=)\s*(-?\d+(?:\.\d+)?)$/);
      if (hm) {
        const [, col, op, num] = hm;
        const v = Number(num);
        rows = rows.filter((r) => op === '>' ? r[col] > v : op === '>=' ? r[col] >= v : op === '<' ? r[col] < v : r[col] == v);
        plan.push(`Having Filter (${havingPart})`);
      }
    }
  } else if (selectPart.trim() !== '*') {
    const hasWin = selectCols.some((c) => /\bOVER\s*\(/i.test(c));
    if (hasWin) plan.push('Window Operator (ROW_NUMBER / Running SUM)');
    rows = rows.map((r, rIdx) => {
      const out = {};
      selectCols.forEach((expr) => {
        const aliasMatch = expr.match(/^(.+?)\s+AS\s+(\w+)$/i);
        const rawExpr = aliasMatch ? aliasMatch[1].trim() : expr;
        const alias = aliasMatch ? aliasMatch[2].trim() : rawExpr.replace(/[^\w]/g, '_');
        if (/^ROW_NUMBER\(\)\s+OVER\s*\(/i.test(rawExpr)) {
          out[alias] = rIdx + 1;
        } else if (/^SUM\((\w+)\)\s+OVER\s*\(/i.test(rawExpr)) {
          const sumCol = rawExpr.match(/^SUM\((\w+)\)/i)[1];
          out[alias] = Number(rows.slice(0, rIdx + 1).reduce((a, b) => a + Number(b[sumCol] || 0), 0).toFixed(2));
        } else {
          out[alias] = evalScalarExpr(rawExpr, r);
        }
      });
      return out;
    });
  }

  if (orderPart) {
    const om = orderPart.trim().match(/^(\w+)(?:\s+(ASC|DESC))?$/i);
    if (om) {
      const col = om[1];
      const dir = (om[2] || 'ASC').toUpperCase() === 'DESC' ? -1 : 1;
      rows.sort((a, b) => (a[col] > b[col] ? dir : a[col] < b[col] ? -dir : 0));
      plan.push(`Sort (${col} ${dir < 0 ? 'DESC' : 'ASC'})`);
    }
  }

  if (limitPart) {
    rows = rows.slice(0, parseInt(limitPart, 10));
    plan.push(`Limit (${limitPart})`);
  }

  return { rows, plan, prunedRatio, fanoutWarning };
}

function runInMemorySql(sqlText) {
  const clean = sqlText.replace(/--.*$/gm, '').replace(/;/g, '').trim();
  const cteMatch = clean.match(/^WITH\s+(\w+)\s+AS\s*\(([\s\S]+?)\)\s*(SELECT[\s\S]+)$/i);
  if (cteMatch) {
    const [, cteName, cteBody, mainSelect] = cteMatch;
    const cteRes = runSingleSelect(cteBody);
    const mainRes = runSingleSelect(mainSelect, { [cteName.toLowerCase()]: cteRes.rows });
    mainRes.plan.unshift(`CTE Build (${cteName}: ${cteRes.rows.length} rows)`);
    return mainRes;
  }
  return runSingleSelect(clean);
}

function buildSqlAutoChart(rows) {
  if (!rows.length) return '';
  const keys = Object.keys(rows[0]);
  const labelKey = keys[0];
  const numKey = keys.find((k) => typeof rows[0][k] === 'number');
  if (!numKey) return '';
  const maxVal = Math.max(1, ...rows.map((r) => Math.abs(Number(r[numKey]) || 0)));
  const bars = rows.slice(0, 6).map((r, i) => {
    const val = Number(r[numKey]) || 0;
    const w = Math.max(6, (Math.abs(val) / maxVal) * 210);
    const y = 14 + i * 24;
    const col = val >= 0 ? '#86efac' : '#fb7185';
    return `
      <text x="8" y="${y + 12}" fill="currentColor" fill-opacity="0.75" font-size="10" font-family="IBM Plex Mono, monospace">${escapeHtml(String(r[labelKey]).slice(0, 14))}</text>
      <rect x="128" y="${y + 2}" width="${w.toFixed(1)}" height="14" rx="4" fill="${col}" fill-opacity="0.85" />
      <text x="${(134 + w).toFixed(1)}" y="${y + 12}" fill="currentColor" font-size="10" font-family="IBM Plex Mono, monospace">${val.toLocaleString()}</text>`;
  });
  return `
    <div class="lab-chart-box">
      <div class="lab-chart-title"><span>AUTO-VISUALIZED SQL OUTPUT (${escapeHtml(numKey)} BY ${escapeHtml(labelKey)})</span><span>CLIENT ENGINE</span></div>
      <svg style="width:100%;height:${24 + rows.slice(0, 6).length * 24}px;display:block" viewBox="0 0 430 ${24 + rows.slice(0, 6).length * 24}">
        ${bars.join('')}
      </svg>
    </div>`;
}

export function renderLiveSqlLab(stage) {
  const PRESETS = {
    ga4: `SELECT device, SUM(sessions) AS total_sessions, SUM(purchases) AS total_orders\nFROM ga4_sessions\nWHERE event_date >= '2026-01-12'\nGROUP BY device\nORDER BY total_orders DESC;`,
    cte: `WITH regional_alm AS (\n  SELECT region, SUM(banks) AS bank_cnt, AVG(nim_bps) AS avg_nim\n  FROM banking_alm\n  GROUP BY region\n)\nSELECT region, bank_cnt, ROUND(avg_nim, 1) AS net_nim_bps\nFROM regional_alm\nORDER BY net_nim_bps DESC;`,
    fanout: `SELECT g.device, g.sessions, e.var_cut_pct\nFROM ga4_sessions g\nJOIN ab_experiments e ON g.device = e.cohort\nLIMIT 6;`,
    mis: `SELECT region, SUM(orders) AS total_orders, SUM(net_gbp) AS realized_net_gbp\nFROM mis_orders\nGROUP BY region\nORDER BY realized_net_gbp DESC;`,
  };

  stage.innerHTML = `
    <div style="display:flex;flex-direction:column;gap:12px">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
        <div class="code-vault-tabs" style="margin-bottom:0">
          <button class="btn-primary btn-sm lsql-pre" data-p="ga4" type="button">1. GA4 Partition Funnel</button>
          <button class="btn-outline btn-sm lsql-pre" data-p="cte" type="button">2. WITH CTE Treasury</button>
          <button class="btn-outline btn-sm lsql-pre" data-p="fanout" type="button">3. Join Fan-Out Guard</button>
          <button class="btn-outline btn-sm lsql-pre" data-p="mis" type="button">4. Multi-Region MIS</button>
        </div>
        <button id="lsql-fmt-btn" class="btn-subtle" type="button">Format SQL</button>
      </div>
      <textarea id="lsql-in" class="sql-box" rows="5">${PRESETS.ga4}</textarea>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button id="lsql-run" class="btn-primary btn-sm" type="button">Execute AST Query ▶</button>
          <button id="lsql-export-csv" class="btn-outline btn-sm" type="button">Export Result CSV ↓</button>
        </div>
        <span id="lsql-meta" style="font-family:var(--mono);font-size:0.72rem;color:var(--sage)">Tables: ${Object.keys(TABLES).join(' · ')}</span>
      </div>
      <div id="lsql-out"></div>
    </div>`;

  let lastRows = [];
  const exec = () => {
    const out = document.getElementById('lsql-out');
    const meta = document.getElementById('lsql-meta');
    const t0 = performance.now();
    try {
      const { rows, plan, prunedRatio, fanoutWarning } = runInMemorySql(document.getElementById('lsql-in').value);
      lastRows = rows;
      const ms = (performance.now() - t0).toFixed(2);
      if (!rows.length) {
        out.innerHTML = `<p class="section-note">0 rows matched. Plan: ${escapeHtml(plan.join(' → '))}</p>`;
        return;
      }
      const cols = Object.keys(rows[0]);
      meta.textContent = `${rows.length} rows in ${ms} ms · ${prunedRatio ? `${prunedRatio}% Pruned · ` : ''}Tables: ${Object.keys(TABLES).length}`;
      out.innerHTML = `
        ${fanoutWarning ? `<div class="bench-item" style="border-color:var(--crimson);color:var(--crimson);margin-bottom:8px"><span>GRAIN GUARDRAIL</span><strong>${escapeHtml(fanoutWarning)}</strong></div>` : ''}
        <div class="sub-box" style="margin-bottom:10px;padding:8px 12px;font-family:var(--mono);font-size:0.68rem;color:var(--muted)">
          <strong style="color:var(--champagne)">PHYSICAL PLAN:</strong> ${plan.map(escapeHtml).join(' → ')}
        </div>
        <div class="matrix-table-wrap">
          <table class="gate-table">
            <thead><tr>${cols.map((c) => `<th>${escapeHtml(c)}</th>`).join('')}</tr></thead>
            <tbody>${rows.slice(0, 60).map((r) => `<tr>${cols.map((c) => `<td>${r[c] === null || r[c] === undefined ? '<em style="opacity:0.55">NULL</em>' : typeof r[c] === 'number' ? r[c].toLocaleString() : escapeHtml(r[c])}</td>`).join('')}</tr>`).join('')}</tbody>
          </table>
        </div>
        ${buildSqlAutoChart(rows)}`;
    } catch (err) {
      meta.textContent = 'SQL Parser Diagnostic';
      out.innerHTML = `<div class="bench-item"><span>SQL PARSER</span><strong>${escapeHtml(err.message)}</strong></div>`;
    }
  };

  stage.querySelectorAll('.lsql-pre').forEach((b) => {
    b.addEventListener('click', () => {
      stage.querySelectorAll('.lsql-pre').forEach((x) => {
        x.className = `${x === b ? 'btn-primary' : 'btn-outline'} btn-sm lsql-pre`;
      });
      document.getElementById('lsql-in').value = PRESETS[b.dataset.p];
      exec();
    });
  });
  document.getElementById('lsql-run').addEventListener('click', exec);
  document.getElementById('lsql-fmt-btn')?.addEventListener('click', () => {
    const el = document.getElementById('lsql-in');
    if (!el) return;
    el.value = el.value
      .replace(/\b(select|from|where|group by|having|order by|limit|with|join|left join)\b/gi, (m) => `\n${m.toUpperCase()}`)
      .trim();
    window.showAtelierToast?.('Formatted SQL Query ✓');
  });
  document.getElementById('lsql-export-csv')?.addEventListener('click', () => {
    if (!lastRows.length) return;
    const cols = Object.keys(lastRows[0]);
    const csv = [cols.map(sanitizeCsvCell).join(','), ...lastRows.map((r) => cols.map((c) => sanitizeCsvCell(r[c])).join(','))].join('\n');
    const a = document.createElement('a');
    a.href = `data:text/csv;charset=utf-8,${encodeURIComponent(csv)}`;
    a.download = 'sql_os_query_output.csv';
    a.click();
    window.showAtelierToast?.(`Exported ${lastRows.length} rows to CSV ✓`);
  });
  exec();
}

function bigramSim(a, b) {
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const s1 = norm(a);
  const s2 = norm(b);
  if (!s1 || !s2) return 0;
  if (s1 === s2) return 1;
  const g1 = new Set();
  for (let i = 0; i < s1.length - 1; i++) g1.add(s1.slice(i, i + 2));
  let inter = 0;
  let total = g1.size;
  for (let i = 0; i < s2.length - 1; i++) {
    const bg = s2.slice(i, i + 2);
    total++;
    if (g1.has(bg)) inter++;
  }
  return (2 * inter) / Math.max(1, total);
}

export function renderFuzzyAndEtlLab(stage) {
  const PAIRS = [
    ['HDFC Life Insurance Co.', 'HDFC Standard Life'],
    ['H.D.F.C. Life Ltd.', 'HDFC Life Ins'],
    ['ICICI Prudential', 'ICICI Pru Life'],
    ['SBI Life Insurance', 'Axis Max Life'],
  ];
  const ETL_STEPS = [
    { step: 'Stage 1 · Raw Drop', row: '{ id: " row-04 ", amt: "£1.42k ", date: "2024/13/01" }', note: 'Leading whitespace, GBP shorthand unit, ambiguous date.' },
    { step: 'Stage 2 · Regex Trim', row: '{ id: "ROW-04", amt: "1.42k", date: "2024-01-13" }', note: 'Normalized uppercase key & ISO-8601 date.' },
    { step: 'Stage 3 · Rule R6 Scale', row: '{ id: "ROW-04", amt_gbp: 1420.00, valid: true }', note: 'Converted GBP shorthand to float & passed control check.' },
  ];
  let etlIdx = 0;

  stage.innerHTML = `
    <div class="lab-grid">
      <div class="sub-box">
        <div class="lab-chart-title"><span>FUZZY ENTITY RESOLUTION (BIGRAM SIMILARITY)</span><strong id="fuz-th-lbl">0.70</strong></div>
        <input id="fuz-th-in" class="lab-slider" type="range" min="0.45" max="0.95" step="0.05" value="0.70" />
        <table class="gate-table">
          <thead><tr><th>Entity Pair</th><th>Score</th><th>Verdict</th></tr></thead>
          <tbody id="fuz-body"></tbody>
        </table>
      </div>
      <div style="display:flex;flex-direction:column;gap:14px">
        <div class="sub-box">
          <div class="lab-chart-title"><span>ETL STEP-BY-STEP ROW TRACE</span><button id="etl-next-btn" class="btn-subtle" type="button">Next Stage →</button></div>
          <div class="bench-item">
            <span id="etl-step-lbl">${ETL_STEPS[0].step}</span>
            <strong id="etl-row-lbl" style="font-family:var(--mono);font-size:0.78rem">${ETL_STEPS[0].row}</strong>
          </div>
          <p id="etl-note-lbl" class="section-note" style="font-size:0.78rem;margin-top:6px">${ETL_STEPS[0].note}</p>
        </div>
        <div class="sub-box">
          <div class="lab-chart-title"><span>RISK CUTOFF PROFIT OPTIMIZER</span><strong id="risk-cut-lbl">Cutoff: 0.45</strong></div>
          <input id="risk-cut-in" class="lab-slider" type="range" min="0.15" max="0.85" step="0.05" value="0.45" />
          <div class="lab-metrics">
            <div class="lab-stat"><span>Fraud Recall</span><strong id="risk-rec">84%</strong></div>
            <div class="lab-stat"><span>Net Portfolio Gain</span><strong id="risk-net" style="color:var(--sage)">INR 18.4L</strong></div>
          </div>
        </div>
      </div>
    </div>`;

  const renderFuzzy = (th) => {
    document.getElementById('fuz-th-lbl').textContent = th.toFixed(2);
    document.getElementById('fuz-body').innerHTML = PAIRS.map(([a, b]) => {
      const sim = bigramSim(a, b);
      const merge = sim >= th;
      return `<tr><td>${a} ↔ ${b}</td><td>${sim.toFixed(2)}</td><td><span class="pill-status ${merge ? 'pill-pass' : 'pill-fail'}">${merge ? 'MERGE' : 'SEPARATE'}</span></td></tr>`;
    }).join('');
  };

  document.getElementById('fuz-th-in').addEventListener('input', (e) => renderFuzzy(parseFloat(e.target.value)));
  renderFuzzy(0.70);

  document.getElementById('etl-next-btn').addEventListener('click', () => {
    etlIdx = (etlIdx + 1) % ETL_STEPS.length;
    const s = ETL_STEPS[etlIdx];
    document.getElementById('etl-step-lbl').textContent = s.step;
    document.getElementById('etl-row-lbl').textContent = s.row;
    document.getElementById('etl-note-lbl').textContent = s.note;
  });

  document.getElementById('risk-cut-in').addEventListener('input', (e) => {
    const c = parseFloat(e.target.value);
    const rec = Math.round(Math.max(32, 108 - c * 62));
    const profit = (24 - Math.pow((c - 0.45) * 4.8, 2) * 3.1).toFixed(1);
    document.getElementById('risk-cut-lbl').textContent = `Cutoff: ${c.toFixed(2)}`;
    document.getElementById('risk-rec').textContent = `${rec}%`;
    document.getElementById('risk-net').textContent = `INR ${profit}L`;
  });
}

// Pure-JS Uncompressed ZIP + OpenXML .xlsx Generator (Zero External Libraries)
function crc32(buf) {
  let c = -1;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
  }
  return (c ^ -1) >>> 0;
}

function buildStoreZip(files) {
  const enc = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  files.forEach(([name, content]) => {
    const nameBytes = enc.encode(name);
    const data = enc.encode(content);
    const crc = crc32(data);

    const lh = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(lh.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(8, 0, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, data.length, true);
    lv.setUint32(22, data.length, true);
    lv.setUint16(26, nameBytes.length, true);
    lh.set(nameBytes, 30);
    localParts.push(lh, data);

    const ch = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(ch.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, data.length, true);
    cv.setUint32(24, data.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint32(42, offset, true);
    ch.set(nameBytes, 46);
    centralParts.push(ch);

    offset += lh.length + data.length;
  });

  const cdSize = centralParts.reduce((a, b) => a + b.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(8, files.length, true);
  ev.setUint16(10, files.length, true);
  ev.setUint32(12, cdSize, true);
  ev.setUint32(16, offset, true);

  return new Blob([...localParts, ...centralParts, eocd], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
}

export function downloadLiveMisXlsx(priceDeltaPct = -4, volumeDeltaPct = -6) {
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const netDelta = (200 * ((1 + priceDeltaPct / 100) * (1 + volumeDeltaPct / 100) - 1)).toFixed(2);
  const rows = [
    ['Pritam Palit Portfolio 2.0 - Live MIS Control-Total & PVM Export'],
    ['SourceFile', 'Layout', 'Status', 'Net_PVM_INR_Lakhs'],
    ['UK_2010-10.csv', 'Layout A (CSV)', 'PASS', netDelta],
    ['EU_2010-09.xlsx', 'Layout B (SAP)', 'PASS', '0.00'],
    ['ROW_2010-12.xlsx', 'Layout C (GBP 000)', 'PASS (+0.42 R6)', '0.00'],
  ];

  const sheetXmlRows = rows
    .map(
      (r, rIdx) =>
        `<row r="${rIdx + 1}">${r
          .map((cell, cIdx) => {
            const ref = `${String.fromCharCode(65 + cIdx)}${rIdx + 1}`;
            return `<c r="${ref}" t="inlineStr"><is><t>${esc(cell)}</t></is></c>`;
          })
          .join('')}</row>`
    )
    .join('');

  const blob = buildStoreZip([
    ['[Content_Types].xml', `<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>`],
    ['_rels/.rels', `<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
    ['xl/workbook.xml', `<?xml version="1.0" encoding="UTF-8"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="MIS_Close" sheetId="1" r:id="rId1"/></sheets></workbook>`],
    ['xl/_rels/workbook.xml.rels', `<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>`],
    ['xl/worksheets/sheet1.xml', `<?xml version="1.0" encoding="UTF-8"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>${sheetXmlRows}</sheetData></worksheet>`],
  ]);

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Pritam_Palit_MIS_Close_PVM.xlsx';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
