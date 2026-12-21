// Portfolio 2.0 v7.0 — Live Data OS: SQL Dialect Translator, JSON-to-DDL Compiler, SQL Linter & SRM Chi-Square Detector

export function renderSqlOsLab(stage) {
  const DIALECTS = {
    bq: `-- BigQuery Partitioned Scalar UNNEST
SELECT
  (SELECT value.int_value FROM UNNEST(event_params) WHERE key = 'ga_session_id') AS session_id,
  SAFE_DIVIDE(SUM(purchases), COUNT(*)) AS cvr
FROM \`prod.ga4_events_*\`
WHERE _TABLE_SUFFIX BETWEEN '20260101' AND '20260131'
GROUP BY 1;`,
    duck: `-- DuckDB Zero-Copy Parquet Query
SELECT
  list_extract(list_filter(event_params, x -> x.key = 'ga_session_id'), 1).value.int_value AS session_id,
  SUM(purchases) * 1.0 / NULLIF(COUNT(*), 0) AS cvr
FROM read_parquet('ga4_events_*.parquet')
GROUP BY 1;`,
    snow: `-- Snowflake Lateral Flatten Mart
SELECT
  f.value:int_value::NUMBER AS session_id,
  DIV0(SUM(purchases), COUNT(*)) AS cvr
FROM prod.ga4_events,
  LATERAL FLATTEN(input => event_params) f
WHERE f.value:key::STRING = 'ga_session_id'
GROUP BY 1;`,
  };

  let curDial = 'bq';

  const draw = () => {
    stage.innerHTML = `
      <div class="lab-grid">
        <div class="sub-box">
          <div class="lab-chart-title"><span>SQL DIALECT TRANSLATOR &amp; ANTI-PATTERN LINTER</span><span id="lint-grade-lbl">GRADE: A+</span></div>
          <div class="code-vault-tabs" style="margin-bottom:8px">
            <button class="${curDial === 'bq' ? 'btn-primary' : 'btn-outline'} btn-sm dial-btn" data-d="bq" type="button">BigQuery</button>
            <button class="${curDial === 'duck' ? 'btn-primary' : 'btn-outline'} btn-sm dial-btn" data-d="duck" type="button">DuckDB</button>
            <button class="${curDial === 'snow' ? 'btn-primary' : 'btn-outline'} btn-sm dial-btn" data-d="snow" type="button">Snowflake</button>
          </div>
          <textarea id="sql-lint-in" class="sql-box" rows="5">${DIALECTS[curDial]}</textarea>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;gap:8px;flex-wrap:wrap">
            <button id="run-sql-lint-btn" class="btn-primary btn-sm" type="button">Audit SQL Quality ▶</button>
            <span id="sql-lint-notes" style="font-family:var(--mono);font-size:0.68rem;color:var(--sage)">Safe division · Bounded scan · Explicit cols ✓</span>
          </div>
        </div>
        <div class="sub-box">
          <div class="lab-chart-title"><span>JSON-TO-DDL COMPILER &amp; SRM CHI-SQUARE GUARD</span><span>SCHEMA + A/B</span></div>
          <textarea id="json-ddl-in" class="sql-box" style="min-height:66px" rows="3">{"order_id": 1042, "bank_code": "HDFC", "amount": 4920.50, "is_valid": true}</textarea>
          <div style="display:flex;gap:8px;margin:8px 0;flex-wrap:wrap">
            <button id="compile-ddl-btn" class="btn-outline btn-sm" type="button">Compile DDL ▶</button>
            <span id="ddl-out-preview" style="font-family:var(--mono);font-size:0.68rem;color:var(--muted)">Ready to infer BigQuery / DuckDB types</span>
          </div>
          <div class="lab-chart-title" style="margin-top:10px"><span>A/B SAMPLE-RATIO MISMATCH (SRM χ² DETECTOR)</span><span id="srm-status-lbl">HEALTHY 50/50</span></div>
          <div class="planner-inputs" style="margin-bottom:4px">
            <label>Control Traffic (n_A)<input id="srm-a" type="number" value="5000" min="100" /></label>
            <label>Treatment Traffic (n_B)<input id="srm-b" type="number" value="5040" min="100" /></label>
          </div>
        </div>
      </div>`;

    stage.querySelectorAll('.dial-btn').forEach((b) => {
      b.addEventListener('click', () => {
        curDial = b.dataset.d;
        draw();
      });
    });

    document.getElementById('run-sql-lint-btn')?.addEventListener('click', () => {
      const sql = (document.getElementById('sql-lint-in')?.value || '').toUpperCase();
      const issues = [];
      if (sql.includes('SELECT *')) issues.push('Avoid SELECT *');
      if (sql.includes('JOIN') && !sql.includes('WITH ')) issues.push('Wrap 1:N JOIN inside CTE');
      if (!sql.includes('NULLIF') && !sql.includes('SAFE_DIVIDE') && !sql.includes('DIV0') && sql.includes('/')) {
        issues.push('Use SAFE_DIVIDE/NULLIF');
      }
      const gradeEl = document.getElementById('lint-grade-lbl');
      const notesEl = document.getElementById('sql-lint-notes');
      if (issues.length === 0) {
        if (gradeEl) gradeEl.textContent = 'GRADE: A+';
        if (notesEl) notesEl.textContent = 'Production-grade SQL: explicit projections, safe division ✓';
      } else {
        if (gradeEl) gradeEl.textContent = issues.length > 1 ? 'GRADE: C' : 'GRADE: B';
        if (notesEl) notesEl.textContent = `Suggestions: ${issues.join(' · ')}`;
      }
    });

    document.getElementById('compile-ddl-btn')?.addEventListener('click', () => {
      try {
        const obj = JSON.parse(document.getElementById('json-ddl-in')?.value || '{}');
        const cols = Object.entries(obj).map(([k, v]) => {
          const t = typeof v === 'number' ? (Number.isInteger(v) ? 'INT64' : 'NUMERIC(18,4)') : typeof v === 'boolean' ? 'BOOL' : 'STRING';
          return `${k} ${t}`;
        });
        document.getElementById('ddl-out-preview').textContent = `CREATE TABLE mart_model (${cols.join(', ')});`;
      } catch {
        document.getElementById('ddl-out-preview').textContent = 'Invalid JSON payload — check brackets/quotes.';
      }
    });

    const evalSrm = () => {
      const a = Math.max(1, Number(document.getElementById('srm-a')?.value || 5000));
      const b = Math.max(1, Number(document.getElementById('srm-b')?.value || 5040));
      const exp = (a + b) / 2;
      const chi2 = ((a - exp) ** 2) / exp + ((b - exp) ** 2) / exp;
      const el = document.getElementById('srm-status-lbl');
      if (el) el.textContent = chi2 > 10.83 ? `SRM ALERT! χ²=${chi2.toFixed(2)} (p<0.001)` : `PASS 50/50 (χ²=${chi2.toFixed(2)})`;
    };
    document.getElementById('srm-a')?.addEventListener('input', evalSrm);
    document.getElementById('srm-b')?.addEventListener('input', evalSrm);
    evalSrm();
  };
  draw();
}
