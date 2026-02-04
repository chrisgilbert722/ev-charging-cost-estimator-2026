export interface EvChargingInput {
    efficiency: '2.5' | '3.0' | '3.5' | '4.0';
    monthlyMiles: '500' | '1000' | '1500' | '2000';
    chargingLocation: 'home' | 'public' | 'mixed';
    electricityTier: 'low' | 'average' | 'high';
    touPricing: 'no' | 'yes';
}

export interface EvChargingResult {
    monthlyCostLow: number;
    monthlyCostHigh: number;
    monthlyKwh: number;
    costPerMile: number;
    gasSavings: number;
    yearlyTotal: number;
}

export const defaultValues: EvChargingInput = {
    efficiency: '3.5',
    monthlyMiles: '1000',
    chargingLocation: 'home',
    electricityTier: 'average',
    touPricing: 'no'
};

export function calculateEvCharging(input: EvChargingInput): EvChargingResult {
    const efficiencyValues: Record<string, number> = { '2.5': 2.5, '3.0': 3.0, '3.5': 3.5, '4.0': 4.0 };
    const milesValues: Record<string, number> = { '500': 500, '1000': 1000, '1500': 1500, '2000': 2000 };
    const electricityRates: Record<string, number> = { low: 0.10, average: 0.14, high: 0.22 };
    const locationMultiplier: Record<string, number> = { home: 1.0, public: 2.5, mixed: 1.6 };

    const efficiency = efficiencyValues[input.efficiency];
    const miles = milesValues[input.monthlyMiles];
    const baseRate = electricityRates[input.electricityTier];
    const locationMult = locationMultiplier[input.chargingLocation];

    const monthlyKwh = Math.round(miles / efficiency);
    const touDiscount = input.touPricing === 'yes' ? 0.85 : 1.0;
    const effectiveRate = baseRate * locationMult * touDiscount;

    const baseCost = monthlyKwh * effectiveRate;
    const monthlyCostLow = Math.round(baseCost * 0.9);
    const monthlyCostHigh = Math.round(baseCost * 1.1);

    const costPerMile = Math.round((baseCost / miles) * 100) / 100;
    const gasCostPerMile = 0.15; // Assume ~30mpg at $4.50/gal
    const gasSavings = Math.round((gasCostPerMile - costPerMile) * miles);
    const yearlyTotal = Math.round(baseCost * 12);

    return {
        monthlyCostLow,
        monthlyCostHigh,
        monthlyKwh,
        costPerMile,
        gasSavings,
        yearlyTotal
    };
}
