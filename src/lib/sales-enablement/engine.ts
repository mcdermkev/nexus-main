/**
 * Nexus AI Solutions: Sales Enablement Calculation Engine
 */

export interface QuoteTier {
  name: string;
  min: number;
  max: number;
  standard: number;
}

export interface FullQuote {
  annualBurn: number;
  recommendedService: string;
  tiers: {
    pilot: QuoteTier;
    build: QuoteTier;
    maintenance: QuoteTier;
  };
}

// 1. The Calculation Engine: Annual Burn
export function calculateAnnualBurn(hoursWeekly: number, hourlyLaborCost: number): number {
  const weeksPerYear = 52;
  return hoursWeekly * hourlyLaborCost * weeksPerYear;
}

// 2. Service Recommendation Logic
const SERVICES = [
  { name: 'SupportForge', keywords: ['support', 'customer', 'tickets', 'resolution', 'helpdesk', 'inquiries'] },
  { name: 'InsightFlow', keywords: ['data', 'bi', 'analytics', 'forecasting', 'sales', 'growth', 'reporting', 'trends'] },
  { name: 'ProcessPilot', keywords: ['workflow', 'automation', 'manual', 'invoices', 'erp', 'crm', 'processing', 'tasks'] },
  { name: 'TalentFlow', keywords: ['hiring', 'recruiting', 'hr', 'resume', 'candidates', 'screening', 'interview'] },
  { name: 'PersonaForge', keywords: ['marketing', 'content', 'campaign', 'ctr', 'ads', 'personalization', 'copy'] },
  { name: 'Vibe Guard', keywords: ['moderation', 'toxic', 'community', 'safety', 'security', 'moderating'] }
];

export function recommendService(painPointDescription: string): string {
  const description = painPointDescription.toLowerCase();
  let bestMatch = SERVICES[0].name;
  let maxMatches = 0;

  SERVICES.forEach(service => {
    const matches = service.keywords.filter(keyword => description.includes(keyword)).length;
    if (matches > maxMatches) {
      maxMatches = matches;
      bestMatch = service.name;
    }
  });

  return bestMatch;
}

// 3. The Quote Generator: 3-Tier logic with Margin Constraints
const SERVICE_BASE_PRICES: Record<string, { pilot: number; build: number; maintenance: number }> = {
  'SupportForge': { pilot: 5000, build: 25000, maintenance: 2000 },
  'InsightFlow': { pilot: 7500, build: 35000, maintenance: 3000 },
  'ProcessPilot': { pilot: 6000, build: 30000, maintenance: 2500 },
  'TalentFlow': { pilot: 5500, build: 28000, maintenance: 2200 },
  'PersonaForge': { pilot: 8000, build: 40000, maintenance: 3500 },
  'Vibe Guard': { pilot: 4500, build: 20000, maintenance: 1500 }
};

export function generateQuote(
  serviceName: string, 
  internalLaborCost: number = 5000, 
  hoursWeekly: number, 
  hourlyLaborCost: number
): FullQuote {
  const annualBurn = calculateAnnualBurn(hoursWeekly, hourlyLaborCost);
  const monthlyLaborSavings = annualBurn / 12;

  // 1. The Calculation Engine: Standard Formulas
  // Pilot = 12% of Annual Burn
  const pilotStandard = annualBurn * 0.12;
  // Build = (30% of Annual Burn) - Pilot Price
  const buildStandard = (annualBurn * 0.30) - pilotStandard;
  // Maintenance = Half a week's burn
  const maintenanceStandard = (annualBurn / 52) * 0.5;

  // 2. Refined Range Logic (Min/Max Rules)
  // Rule: Max Price at 50% of Annual Burn (Total Portfolio)
  // Rule: Min Price at 25% of Annual Burn (Total Portfolio)
  // We distribute these percentages across the tiers
  
  const calculateTier = (
    standard: number, 
    minRatio: number, 
    maxRatio: number, 
    laborCost: number,
    isMaintenance: boolean = false
  ): QuoteTier => {
    let max = annualBurn * maxRatio;
    let min = annualBurn * minRatio;

    // 1. Profit Margin Guardrail: Min Price never drops below a 30% margin based on laborCost
    const absoluteMinWithMargin = laborCost / 0.70;
    if (min < absoluteMinWithMargin) {
      min = absoluteMinWithMargin;
    }

    // 2. Ensure logical range: Max must always be at least 25% higher than Min
    if (max < min * 1.25) {
      max = min * 1.25;
    }

    // 3. Ensure standard is within range
    if (standard < min) standard = min * 1.1;
    if (standard > max) standard = max * 0.9;

    // 4. Maintenance specific constraint: Never exceed 15% of monthly labor savings
    // This is the ABSOLUTE CEILING for maintenance
    if (isMaintenance) {
      const maxLimit = monthlyLaborSavings * 0.15;
      if (max > maxLimit) {
        max = maxLimit;
        // Adjust standard and min downward to fit under the cap
        if (standard > max) standard = max * 0.9;
        min = standard * 0.75;
      }
    }

    return {
      name: '', // Set later
      standard: Math.round(standard),
      min: Math.round(min),
      max: Math.round(max)
    };
  };

  // Distribution Ratios for Min/Max (Totaling 25% and 50% respectively)
  // Standard is 12% + 18% = 30%
  // Min (25% total): Pilot 10%, Build 15%
  // Max (50% total): Pilot 20%, Build 30%

  return {
    annualBurn,
    recommendedService: serviceName,
    tiers: {
      pilot: { 
        ...calculateTier(pilotStandard, 0.10, 0.20, internalLaborCost * 0.4), 
        name: 'Pilot Phase' 
      },
      build: { 
        ...calculateTier(buildStandard, 0.15, 0.30, internalLaborCost), 
        name: 'Full Build' 
      },
      maintenance: { 
        // For maintenance, we prioritize the 15% cap rule over the 30% margin floor
        // and assume maintenance internal cost is lower (5% instead of 15%)
        ...calculateTier(maintenanceStandard, 0, 0, internalLaborCost * 0.05, true), 
        name: 'Monthly Maintenance' 
      }
    }
  };
}
