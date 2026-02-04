import { EvChargingResult } from '../logic/evChargingCalculations';
interface ResultsPanelProps { result: EvChargingResult; }
export default function ResultsPanel({ result }: ResultsPanelProps) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const bg = result.monthlyCostHigh <= 80 ? 'var(--color-positive)' : 'var(--color-negative)';
    return (
        <div className="results-panel" style={{ background: bg }}>
            <h2>Estimated Monthly EV Charging Cost</h2>
            <div className="hero-number">{fmt(result.monthlyCostLow)} – {fmt(result.monthlyCostHigh)}</div>
            <div className="hero-label">your estimated monthly charging cost</div>
            <div className="secondary-results">
                <div className="secondary-stat"><div className="stat-value">${result.costPerMile.toFixed(2)}</div><div className="stat-label">Cost Per Mile</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.gasSavings)}</div><div className="stat-label">Monthly Gas Savings</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.yearlyTotal)}</div><div className="stat-label">Yearly Cost</div></div>
            </div>
        </div>
    );
}
