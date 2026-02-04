import { EvChargingResult, EvChargingInput } from '../logic/evChargingCalculations';
interface Props { result: EvChargingResult; inputs: EvChargingInput; }
export default function BreakdownTable({ result, inputs }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const locationLabels: Record<string, string> = { home: 'Home', public: 'Public', mixed: 'Mixed' };
    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Cost Breakdown</h2>
            <table><thead><tr><th>Factor</th><th style={{ textAlign: 'right' }}>Value</th></tr></thead>
            <tbody>
                <tr><td>Vehicle Efficiency</td><td style={{ textAlign: 'right' }}>{inputs.efficiency} mi/kWh</td></tr>
                <tr><td>Monthly Miles</td><td style={{ textAlign: 'right' }}>{parseInt(inputs.monthlyMiles).toLocaleString()}</td></tr>
                <tr><td>Charging Location</td><td style={{ textAlign: 'right' }}>{locationLabels[inputs.chargingLocation]}</td></tr>
                <tr><td>Time-of-Use Pricing</td><td style={{ textAlign: 'right' }}>{inputs.touPricing === 'yes' ? 'Yes' : 'No'}</td></tr>
                <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Monthly kWh Needed</td><td style={{ textAlign: 'right' }}>{result.monthlyKwh} kWh</td></tr>
                <tr><td>Cost Per Mile</td><td style={{ textAlign: 'right' }}>${result.costPerMile.toFixed(2)}</td></tr>
                <tr><td>Savings vs Gas</td><td style={{ textAlign: 'right' }}>{fmt(result.gasSavings)}/month</td></tr>
                <tr style={{ fontWeight: 700, fontSize: '1.1rem', color: result.monthlyCostHigh <= 80 ? 'var(--color-positive)' : 'var(--color-negative)' }}><td>Monthly Cost</td><td style={{ textAlign: 'right' }}>{fmt(result.monthlyCostLow)} – {fmt(result.monthlyCostHigh)}</td></tr>
            </tbody></table>
        </div>
    );
}
