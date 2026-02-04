import { EvChargingInput } from '../logic/evChargingCalculations';
interface Props { inputs: EvChargingInput; onInputChange: (inputs: Partial<EvChargingInput>) => void; }
export default function InputCard({ inputs, onInputChange }: Props) {
    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Your Information</h2>
            <div className="input-grid">
                <div className="input-group">
                    <label htmlFor="efficiency">Vehicle Efficiency</label>
                    <select id="efficiency" value={inputs.efficiency} onChange={e => onInputChange({ efficiency: e.target.value as EvChargingInput['efficiency'] })}>
                        <option value="2.5">2.5 mi/kWh (large EV/truck)</option><option value="3.0">3.0 mi/kWh (mid-size)</option><option value="3.5">3.5 mi/kWh (efficient)</option><option value="4.0">4.0 mi/kWh (very efficient)</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="monthlyMiles">Miles Driven/Month</label>
                    <select id="monthlyMiles" value={inputs.monthlyMiles} onChange={e => onInputChange({ monthlyMiles: e.target.value as EvChargingInput['monthlyMiles'] })}>
                        <option value="500">500 miles</option><option value="1000">1,000 miles</option><option value="1500">1,500 miles</option><option value="2000">2,000 miles</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="chargingLocation">Charging Location</label>
                    <select id="chargingLocation" value={inputs.chargingLocation} onChange={e => onInputChange({ chargingLocation: e.target.value as EvChargingInput['chargingLocation'] })}>
                        <option value="home">Home Only</option><option value="public">Public Only</option><option value="mixed">Mixed (Home + Public)</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="electricityTier">Electricity Rate</label>
                    <select id="electricityTier" value={inputs.electricityTier} onChange={e => onInputChange({ electricityTier: e.target.value as EvChargingInput['electricityTier'] })}>
                        <option value="low">Low ($0.10/kWh)</option><option value="average">Average ($0.14/kWh)</option><option value="high">High ($0.22/kWh)</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="touPricing">Time-of-Use Pricing</label>
                    <select id="touPricing" value={inputs.touPricing} onChange={e => onInputChange({ touPricing: e.target.value as EvChargingInput['touPricing'] })}>
                        <option value="no">No</option><option value="yes">Yes (off-peak charging)</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
