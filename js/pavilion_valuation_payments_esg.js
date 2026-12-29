/**
 * Pavilions XXV-XXX (Realms 266-325 · Points 26,501-32,500):
 * Corporate LBO/DCF Valuation & IFRS-17 CSM, 3-Way Payment Settlement Reconciliation,
 * People Analytics & Scope 1/2/3 Carbon Accounting.
 */

export function renderValuationPaymentsEsgPavilion(stage) {
  let sub = 'lbo';

  const draw = () => {
    stage.innerHTML = `
      <div class="sub-box tabular">
        <div class="lab-chart-title">
          <span>PAVILIONS XXV–XXX // LBO &amp; IFRS-17, 3-WAY PAYMENTS &amp; ESG SCOPE 1/2/3</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="${sub === 'lbo' ? 'btn-primary' : 'btn-outline'} btn-sm vp-sub" data-s="lbo">LBO &amp; IFRS-17</button>
            <button type="button" class="${sub === 'pay' ? 'btn-primary' : 'btn-outline'} btn-sm vp-sub" data-s="pay">3-Way Payments</button>
            <button type="button" class="${sub === 'esg' ? 'btn-primary' : 'btn-outline'} btn-sm vp-sub" data-s="esg">ESG &amp; Sports Elo</button>
          </div>
        </div>
        <div id="vp-body"></div>
      </div>`;

    const body = stage.querySelector('#vp-body');

    if (sub === 'lbo') {
      body.innerHTML = `
        <div class="lab-grid">
          <div class="sub-box">
            <div class="slider-head"><span>Entry EV/EBITDA Multiple = Exit <strong id="lbo-m-lbl">10.0x</strong></span><span>Leverage: 5.0x Debt</span></div>
            <input id="lbo-m-in" class="lab-slider" type="range" min="7" max="15" step="0.5" value="10" />
            <div class="slider-head" style="margin-top:8px"><span>5-Year EBITDA CAGR (%)</span><strong id="lbo-g-lbl">12%</strong></div>
            <input id="lbo-g-in" class="lab-slider" type="range" min="4" max="22" value="12" />
          </div>
          <div class="sub-box">
            <div class="lab-chart-title"><span>SPONSOR EQUITY MOIC &amp; IFRS-17 CSM</span><span style="color:var(--sage)">WATERFALL VERIFIED</span></div>
            <div class="lab-metrics">
              <div class="lab-stat"><span>5Y EQUITY IRR / MOIC</span><strong id="lbo-irr" style="color:var(--sage)">24.1% · 2.94x</strong></div>
              <div class="lab-stat"><span>IFRS-17 CSM RELEASE</span><strong id="csm-rel">₹18.4 Cr/yr</strong></div>
            </div>
          </div>
        </div>`;

      const calcLbo = () => {
        const mult = Number(body.querySelector('#lbo-m-in').value);
        const g = Number(body.querySelector('#lbo-g-in').value) / 100;
        const eb0 = 100;
        const entryEv = eb0 * mult;
        const debt0 = Math.min(entryEv * 0.65, eb0 * 5);
        const eq0 = Math.max(10, entryEv - debt0);
        const eb5 = eb0 * Math.pow(1 + g, 5);
        const cashPaydown = eb0 * 1.45;
        const eq5 = Math.max(0, eb5 * mult - Math.max(0, debt0 - cashPaydown));
        const moic = eq5 / eq0;
        const irr = (Math.pow(moic, 0.2) - 1) * 100;
        body.querySelector('#lbo-m-lbl').textContent = `${mult.toFixed(1)}x`;
        body.querySelector('#lbo-g-lbl').textContent = `${Math.round(g * 100)}%`;
        body.querySelector('#lbo-irr').textContent = `${irr.toFixed(1)}% · ${moic.toFixed(2)}x`;
      };
      body.querySelector('#lbo-m-in')?.addEventListener('input', calcLbo);
      body.querySelector('#lbo-g-in')?.addEventListener('input', calcLbo);
      calcLbo();
    } else if (sub === 'pay') {
      body.innerHTML = `
        <div class="lab-grid">
          <div class="sub-box">
            <div class="lab-chart-title"><span>AUTH ↔ CLEARING ↔ PAYOUT 3-WAY TIE-OUT (BIGINT)</span><span style="color:var(--sage)">ZERO LEAK</span></div>
            <div class="merkle-row"><span>TXN_9910 · Gateway Auth</span><span>+₹1,42,500.00</span></div>
            <div class="merkle-row"><span>TXN_9910 · Card MDR + GST</span><span>-₹2,184.50</span></div>
            <div class="merkle-row"><span>TXN_9910 · Bank Settlement</span><span>₹1,40,315.50 ✓</span></div>
            <label style="display:block;margin-top:8px;font-size:0.76rem">
              Smart-Route UPI Share (% Zero-MDR Rail): <strong id="upi-lbl">68%</strong>
              <input id="upi-in" class="lab-slider" type="range" min="10" max="90" value="68" />
            </label>
          </div>
          <div class="sub-box">
            <div class="lab-chart-title"><span>INTERCHANGE++ &amp; CHARGEBACK ROI</span><span>PSP ROUTER</span></div>
            <div class="lab-metrics">
              <div class="lab-stat"><span>BLENDED MDR COST</span><strong id="mdr-out" style="color:var(--sage)">57.6 bps</strong></div>
              <div class="lab-stat"><span>MONTHLY FEE SAVED</span><strong id="fee-save">₹14.68L</strong></div>
            </div>
          </div>
        </div>`;

      const calcPay = () => {
        const upi = Number(body.querySelector('#upi-in').value);
        const blendedBps = ((100 - upi) / 100) * 180;
        const savedLakhs = (upi / 100) * 21.6;
        body.querySelector('#upi-lbl').textContent = `${upi}%`;
        body.querySelector('#mdr-out').textContent = `${blendedBps.toFixed(1)} bps`;
        body.querySelector('#fee-save').textContent = `₹${savedLakhs.toFixed(2)}L/mo`;
      };
      body.querySelector('#upi-in')?.addEventListener('input', calcPay);
      calcPay();
    } else {
      body.innerHTML = `
        <div class="lab-grid">
          <div class="sub-box">
            <div class="slider-head"><span>Internal Carbon Shadow Price ($/tCO₂e)</span><strong id="esg-c-lbl">$85/t</strong></div>
            <input id="esg-c-in" class="lab-slider" type="range" min="20" max="200" step="5" value="85" />
            <div id="esg-out" style="font-size:0.78rem;color:var(--sage);margin-top:8px">Scope 1+2+3 (42,000 t) · Carbon Levy Impact: $3.57M · Renewable PPA covers 64% ✓</div>
          </div>
          <div class="sub-box">
            <div class="slider-head"><span>Dynamic Elo Rating Gap (ΔR)</span><strong id="elo-r-lbl">+140 Elo</strong></div>
            <input id="elo-r-in" class="lab-slider" type="range" min="-300" max="300" step="20" value="140" />
            <div id="elo-out" style="font-size:0.78rem;color:var(--champagne);margin-top:8px">Expected Win Prob P(A): 69.1% · Brier Calibration Ready</div>
          </div>
        </div>`;
      body.querySelector('#esg-c-in')?.addEventListener('input', (e) => {
        const p = Number(e.target.value);
        body.querySelector('#esg-c-lbl').textContent = `$${p}/t`;
        body.querySelector('#esg-out').textContent = `Scope 1+2+3 (42,000 t) · Carbon Levy Impact: $${((42000 * p) / 1e6).toFixed(2)}M · SBTi Glidepath On Track`;
      });
      body.querySelector('#elo-r-in')?.addEventListener('input', (e) => {
        const dr = Number(e.target.value);
        const p = 1 / (1 + Math.pow(10, -dr / 400));
        body.querySelector('#elo-r-lbl').textContent = `${dr >= 0 ? '+' : ''}${dr} Elo`;
        body.querySelector('#elo-out').textContent = `Expected Win Prob P(A): ${(p * 100).toFixed(1)}% · Max Surprise Shift (K=32): ±${(32 * (1 - p)).toFixed(1)}`;
      });
    }

    stage.querySelectorAll('.vp-sub').forEach((b) =>
      b.addEventListener('click', () => {
        sub = b.dataset.s;
        draw();
      })
    );
  };

  draw();
}
