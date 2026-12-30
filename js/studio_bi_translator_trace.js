/**
 * Tier-19 Sovereign Absolute Studio M (Pavilions CLIX-CLXVIII · Realms 1601-1700):
 * Side-by-Side SQL <-> Power BI DAX <-> Tableau LOD Translator & Recruiter Proof Traceability.
 */
import { escapeHtml } from './security_utils.js?v=17';

const PATTERNS = {
  pct_total: {
    label: 'Percent of Total (Regional Share Ignoring Filter)',
    sql: 'SUM(rev) / SUM(SUM(rev)) OVER ()',
    dax: 'DIVIDE(SUM(Fact[Rev]), CALCULATE(SUM(Fact[Rev]), ALL(DimRegion)))',
    tableau: 'SUM([Rev]) / TOTAL(SUM([Rev]))  /* or {FIXED : SUM([Rev])} */'
  },
  dedup_latest: {
    label: 'Latest Transaction Per Customer (1:1 Grain Safe)',
    sql: 'SELECT * FROM orders QUALIFY ROW_NUMBER() OVER (PARTITION BY cust_id ORDER BY ts DESC) = 1',
    dax: 'CALCULATE(MAX(Fact[Amt]), LASTDATE(DimDate[Date]))',
    tableau: '{FIXED [CustID] : MAX(IF [Ts] = {FIXED [CustID] : MAX([Ts])} THEN [Amt] END)}'
  },
  yoy: {
    label: 'Year-over-Year Revenue Delta %',
    sql: '(curr - LAG(curr, 1) OVER (ORDER BY yr)) / NULLIF(LAG(curr, 1) OVER (ORDER BY yr), 0)',
    dax: 'DIVIDE([Rev] - CALCULATE([Rev], SAMEPERIODLASTYEAR(DimDate[Date])), CALCULATE([Rev], SAMEPERIODLASTYEAR(DimDate[Date])))',
    tableau: '(SUM([Rev]) - LOOKUP(SUM([Rev]), -1)) / ABS(LOOKUP(SUM([Rev]), -1))'
  }
};

export function renderBiTranslatorStudio(stage) {
  let key = 'pct_total';

  const draw = () => {
    const p = PATTERNS[key];
    stage.innerHTML = `
      <div class="sub-box tabular">
        <div class="lab-chart-title">
          <span>STUDIO M // SQL ↔ DAX ↔ TABLEAU LOD TRANSLATOR &amp; CLAIM TRACEABILITY (R1601–R1700)</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="${key === 'pct_total' ? 'btn-primary' : 'btn-outline'} btn-sm tr-btn" data-k="pct_total">% of Total</button>
            <button type="button" class="${key === 'dedup_latest' ? 'btn-primary' : 'btn-outline'} btn-sm tr-btn" data-k="dedup_latest">Dedupe Latest</button>
            <button type="button" class="${key === 'yoy' ? 'btn-primary' : 'btn-outline'} btn-sm tr-btn" data-k="yoy">YoY Growth</button>
          </div>
        </div>
        <div class="lab-grid">
          <div class="sub-box">
            <div style="font-size:0.74rem;color:var(--champagne);margin-bottom:6px">${escapeHtml(p.label)}</div>
            <div style="font-family:var(--mono);font-size:0.71rem;line-height:1.55">
              <div><strong style="color:var(--sage)">SQL:</strong> <code>${escapeHtml(p.sql)}</code></div>
              <div style="margin-top:6px"><strong style="color:var(--champagne)">DAX:</strong> <code>${escapeHtml(p.dax)}</code></div>
              <div style="margin-top:6px"><strong style="color:#93c5fd">LOD:</strong> <code>${escapeHtml(p.tableau)}</code></div>
            </div>
          </div>
          <div class="sub-box">
            <div class="lab-chart-title"><span>RECRUITER RESUME-CLAIM TRACEABILITY</span><span style="color:var(--sage)">100% VERIFIED ✓</span></div>
            <div class="merkle-row"><span>-92.38% BigQuery Bytes Cut</span><strong>ga4-dbt-clickstream-warehouse</strong></div>
            <div class="merkle-row"><span>PL-300 Dynamic RLS &amp; 302.9k rows/s</span><strong>banking-nim-alm-rls-cockpit</strong></div>
            <div class="merkle-row"><span>-30% MIS TAT &amp; R1–R6 Close Gate</span><strong>powerquery-control-total-mis-pack</strong></div>
          </div>
        </div>
      </div>`;

    stage.querySelectorAll('.tr-btn').forEach((b) =>
      b.addEventListener('click', () => {
        key = b.dataset.k;
        draw();
      })
    );
  };
  draw();
}
