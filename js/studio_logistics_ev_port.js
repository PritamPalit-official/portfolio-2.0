/**
 * Tier-17 Sovereign Infinite Studio H (Pavilions CIX-CXVIII · Realms 1101-1200):
 * Air vs Ocean Carbon-Working Capital Frontier & Port Berth Erlang Queue.
 */

export function renderLogisticsEvPortStudio(stage) {
  stage.innerHTML = `
    <div class="sub-box tabular">
      <div class="lab-chart-title">
        <span>STUDIO H // AIR VS OCEAN WORKING-CAPITAL &amp; PORT ERLANG QUEUE (R1101–R1200)</span>
        <span style="color:var(--sage)">LOGISTICS TOWER</span>
      </div>
      <div class="lab-grid">
        <div class="sub-box">
          <div class="slider-head"><span>Air Freight Rush Share (%)</span><strong id="lg-air-lbl">15% Air / 85% Ocean</strong></div>
          <input id="lg-air-in" class="lab-slider" type="range" min="0" max="100" step="5" value="15" />
          <div id="lg-out" style="font-size:0.78rem;color:var(--champagne);margin-top:8px">Landed Freight: $412/pallet · Inventory Hold: 28.4d · CO₂e: 0.42 t ✓</div>
        </div>
        <div class="sub-box">
          <div class="lab-chart-title"><span>PORT BERTH DEMURRAGE &amp; EV FLEET</span><span>SLA GUARD</span></div>
          <div class="merkle-row"><span>Berth Utilization (3 Cranes, λ=2.4)</span><strong style="color:var(--sage)">ρ = 80% · 1.6h Queue</strong></div>
          <div class="merkle-row"><span>EV Off-Peak 00:00–05:00 Tariff Shift</span><strong style="color:var(--sage)">-38% Depot kWh Cost</strong></div>
        </div>
      </div>
    </div>`;

  const calc = () => {
    const air = Number(stage.querySelector('#lg-air-in').value);
    const ocean = 100 - air;
    const cost = Math.round(240 + air * 11.4);
    const days = (32 - air * 0.24).toFixed(1);
    const co2 = (0.14 + air * 0.019).toFixed(2);
    stage.querySelector('#lg-air-lbl').textContent = `${air}% Air / ${ocean}% Ocean`;
    stage.querySelector('#lg-out').textContent = `Blended Freight: $${cost}/pallet · Transit Cycle: ${days}d · CO₂e: ${co2} t/pallet`;
  };
  stage.querySelector('#lg-air-in')?.addEventListener('input', calc);
  calc();
}
