export const CANONICAL_ORIGIN = 'https://bastelar.com/uk/uc-taper-cue';

export type HouseholdType =
  | 'single_25_plus'
  | 'single_under_25'
  | 'couple_25_plus'
  | 'couple_under_25';

export type UkNation = 'england_wales' | 'scotland' | 'northern_ireland';

export type IncomeMode = 'hours_rate' | 'direct_net';

export type PayFrequency = 'monthly' | 'four_weekly' | 'fortnightly';

export type ScenarioPresetId =
  | 'single_parent_rent'
  | 'couple_16_vs_30h'
  | 'nlw_hours_impact'
  | 'scotland_child_note';

export interface UcThresholds2026 {
  standardSingleUnder25: number;
  standardSingle25Plus: number;
  standardCoupleUnder25: number;
  standardCouple25Plus: number;
  childElementStandard: number;
  childElementFirstPre2017: number;
  lcwraElement: number;
  carerElement: number;
  childcarePct: number;
  childcareMaxOneChild: number;
  childcareMaxTwoPlusChildren: number;
  workAllowanceWithHousing: number;
  workAllowanceNoHousing: number;
  taperRatePct: number;
  aetSingle: number;
  aetCouple: number;
  surplusEarningsThreshold: number;
  nlwHourlyRate: number;
}

export const DEFAULT_THRESHOLDS_2026: UcThresholds2026 = {
  standardSingleUnder25: 338.58,
  standardSingle25Plus: 424.9,
  standardCoupleUnder25: 528.34,
  standardCouple25Plus: 666.97,
  childElementStandard: 303.94,
  childElementFirstPre2017: 351.88,
  lcwraElement: 439.5,
  carerElement: 209.34,
  childcarePct: 85,
  childcareMaxOneChild: 1071.75,
  childcareMaxTwoPlusChildren: 1837.3,
  workAllowanceWithHousing: 427,
  workAllowanceNoHousing: 710,
  taperRatePct: 55,
  aetSingle: 991,
  aetCouple: 1597,
  surplusEarningsThreshold: 2500,
  nlwHourlyRate: 12.71,
};

export interface UcSimulatorInputs {
  householdType: HouseholdType;
  nation: UkNation;
  eligibleChildren: number; // 0..4
  applyTwoChildLimit: boolean;
  firstChildPreApril2017: boolean;
  hasLcwra: boolean;
  hasLcw: boolean;
  hasCarerElement: boolean;
  receivesHousingElement: boolean;
  monthlyEligibleRentOrLha: number;
  monthlyChildcareCost: number;
  incomeMode: IncomeMode;
  currentWeeklyHours: number;
  targetWeeklyHours: number;
  hourlyWage: number;
  currentDirectNetMonthly: number;
  targetDirectNetMonthly: number;
  pensionContributionPct: number;
  payFrequency: PayFrequency;
  simulateTwoPaydaysInPeriod: boolean;
  notes: string;
  thresholds: UcThresholds2026;
}

export interface UcScenarioResult {
  weeklyHours: number;
  monthlyGrossEarnings: number;
  monthlyIncomeTax: number;
  monthlyNationalInsurance: number;
  monthlyPensionContribution: number;
  netTakeHomePay: number;
  ucComputableEarnedIncome: number;
  standardAllowance: number;
  childElement: number;
  housingElement: number;
  childcareElement: number;
  lcwraElement: number;
  carerElement: number;
  maximumUcAward: number;
  eligibleForWorkAllowance: boolean;
  applicableWorkAllowance: number;
  excessEarningsOverAllowance: number;
  ucTaperDeduction: number;
  finalMonthlyUcPayment: number;
  netChildcareOutOfPocket: number;
  totalNetHouseholdDisposableIncome: number;
  pensionUcRecoveryAmount: number;
  pensionTaxNiSavingsAmount: number;
  aetThreshold: number;
  aetStatus: 'intensive' | 'light_touch';
  marginalNextHourGross: number;
  marginalNextHourNetGain: number;
  marginalEffectiveTaxRatePct: number;
  zeroUcNetEarningsPoint: number;
}

export interface TwoPaydaySimulationResult {
  active: boolean;
  payFrequency: PayFrequency;
  singlePaydayGross: number;
  twoPaydayPeriodGross: number;
  twoPaydayIncomeTax: number;
  twoPaydayNi: number;
  twoPaydayPension: number;
  twoPaydayComputableNet: number;
  twoPaydayUcPayment: number;
  ucDropVsNormalMonth: number;
  surplusEarningsTriggered: boolean;
  surplusCarryoverAmount: number;
}

export interface UcComparisonSummary {
  current: UcScenarioResult;
  target: UcScenarioResult;
  deltaGrossMonthly: number;
  deltaNetTakeHome: number;
  deltaUcPayment: number;
  deltaChildcareOutOfPocket: number;
  deltaDisposableIncome: number;
  incrementalEffectiveMarginalRatePct: number;
  incrementalNetGainPerExtraHour: number;
  twoPaydaySimulation: TwoPaydaySimulationResult;
}

export interface SteppedHoursRow {
  weeklyHours: number;
  monthlyGross: number;
  netTakeHome: number;
  ucPayment: number;
  netChildcareOutOfPocket: number;
  totalDisposableIncome: number;
  effectiveMarginalRatePct: number;
  netGainPerExtraHour: number;
  aetStatus: 'intensive' | 'light_touch';
}

export const DEFAULT_INPUTS: UcSimulatorInputs = {
  householdType: 'single_25_plus',
  nation: 'england_wales',
  eligibleChildren: 1,
  applyTwoChildLimit: true,
  firstChildPreApril2017: false,
  hasLcwra: false,
  hasLcw: false,
  hasCarerElement: false,
  receivesHousingElement: true,
  monthlyEligibleRentOrLha: 850,
  monthlyChildcareCost: 420,
  incomeMode: 'hours_rate',
  currentWeeklyHours: 16,
  targetWeeklyHours: 28,
  hourlyWage: 12.71,
  currentDirectNetMonthly: 860,
  targetDirectNetMonthly: 1450,
  pensionContributionPct: 5,
  payFrequency: 'monthly',
  simulateTwoPaydaysInPeriod: false,
  notes: '',
  thresholds: {...DEFAULT_THRESHOLDS_2026},
};

export interface ProgrammaticPreset {
  id: ScenarioPresetId;
  inputs: UcSimulatorInputs;
}

export const PROGRAMMATIC_PRESETS: Record<ScenarioPresetId, UcSimulatorInputs> = {
  single_parent_rent: {
    ...DEFAULT_INPUTS,
    householdType: 'single_25_plus',
    nation: 'england_wales',
    eligibleChildren: 1,
    applyTwoChildLimit: true,
    receivesHousingElement: true,
    monthlyEligibleRentOrLha: 850,
    monthlyChildcareCost: 420,
    incomeMode: 'hours_rate',
    currentWeeklyHours: 16,
    targetWeeklyHours: 28,
    hourlyWage: 12.71,
    pensionContributionPct: 5,
    payFrequency: 'monthly',
    simulateTwoPaydaysInPeriod: false,
  },
  couple_16_vs_30h: {
    ...DEFAULT_INPUTS,
    householdType: 'couple_25_plus',
    nation: 'england_wales',
    eligibleChildren: 2,
    applyTwoChildLimit: true,
    receivesHousingElement: true,
    monthlyEligibleRentOrLha: 950,
    monthlyChildcareCost: 760,
    incomeMode: 'hours_rate',
    currentWeeklyHours: 16,
    targetWeeklyHours: 30,
    hourlyWage: 13.5,
    pensionContributionPct: 5,
    payFrequency: 'monthly',
    simulateTwoPaydaysInPeriod: false,
  },
  nlw_hours_impact: {
    ...DEFAULT_INPUTS,
    householdType: 'single_25_plus',
    nation: 'england_wales',
    eligibleChildren: 0,
    applyTwoChildLimit: true,
    hasLcwra: false,
    hasLcw: false,
    receivesHousingElement: false,
    monthlyEligibleRentOrLha: 0,
    monthlyChildcareCost: 0,
    incomeMode: 'hours_rate',
    currentWeeklyHours: 18,
    targetWeeklyHours: 35,
    hourlyWage: 12.71,
    pensionContributionPct: 5,
    payFrequency: 'monthly',
    simulateTwoPaydaysInPeriod: false,
  },
  scotland_child_note: {
    ...DEFAULT_INPUTS,
    householdType: 'couple_25_plus',
    nation: 'scotland',
    eligibleChildren: 2,
    applyTwoChildLimit: true,
    receivesHousingElement: true,
    monthlyEligibleRentOrLha: 880,
    monthlyChildcareCost: 540,
    incomeMode: 'hours_rate',
    currentWeeklyHours: 24,
    targetWeeklyHours: 37.5,
    hourlyWage: 13.8,
    pensionContributionPct: 8,
    payFrequency: 'four_weekly',
    simulateTwoPaydaysInPeriod: true,
  },
};

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

/**
 * Computes monthly UK Income Tax (2026/27 HMRC / Revenue Scotland bands)
 * on monthly taxable gross (after employee pension relief).
 */
export function computeMonthlyIncomeTax(
  monthlyGrossAfterPension: number,
  nation: UkNation
): number {
  const annualTaxable = Math.max(0, monthlyGrossAfterPension * 12);
  const personalAllowance =
    annualTaxable > 100000
      ? Math.max(0, 12570 - (annualTaxable - 100000) / 2)
      : 12570;
  const taxableAbovePA = Math.max(0, annualTaxable - personalAllowance);

  if (taxableAbovePA <= 0) return 0;

  let annualTax = 0;
  if (nation === 'scotland') {
    // 2026/27 Scottish Income Tax structure (taxable income above PA)
    const bands = [
      {limit: 2827, rate: 0.19}, // Starter
      {limit: 12094, rate: 0.2}, // Basic (up to £27,491)
      {limit: 16171, rate: 0.21}, // Intermediate (up to £43,662)
      {limit: 31338, rate: 0.42}, // Higher (up to £75,000)
      {limit: 50140, rate: 0.45}, // Advanced (up to £125,140)
      {limit: Number.POSITIVE_INFINITY, rate: 0.48}, // Top
    ];
    let remaining = taxableAbovePA;
    for (const band of bands) {
      if (remaining <= 0) break;
      const slice = Math.min(remaining, band.limit);
      annualTax += slice * band.rate;
      remaining -= slice;
    }
  } else {
    // England, Wales & Northern Ireland 2026/27 bands
    const basicBand = 37700; // £12,571 to £50,270
    const higherBand = 74870; // £50,271 to £125,140
    const basicSlice = Math.min(taxableAbovePA, basicBand);
    const higherSlice = Math.min(
      Math.max(0, taxableAbovePA - basicBand),
      higherBand
    );
    const additionalSlice = Math.max(
      0,
      taxableAbovePA - basicBand - higherBand
    );
    annualTax = basicSlice * 0.2 + higherSlice * 0.4 + additionalSlice * 0.45;
  }

  return annualTax / 12;
}

/**
 * Computes monthly Class 1 Employee National Insurance (8% PT–UEL, 2% > UEL).
 */
export function computeMonthlyNationalInsurance(monthlyGross: number): number {
  const annualGross = Math.max(0, monthlyGross * 12);
  const pt = 12570;
  const uel = 50270;
  if (annualGross <= pt) return 0;
  const mainSlice = Math.min(annualGross, uel) - pt;
  const upperSlice = Math.max(0, annualGross - uel);
  const annualNi = mainSlice * 0.08 + upperSlice * 0.02;
  return annualNi / 12;
}

export function computeSingleScenario(
  inputs: UcSimulatorInputs,
  weeklyHoursOverride?: number,
  directNetOverride?: number,
  pensionPctOverride?: number
): UcScenarioResult {
  const t = inputs.thresholds;
  const pensionPct = clamp(
    pensionPctOverride ?? inputs.pensionContributionPct,
    0,
    60
  );
  const childrenCount = clamp(Math.round(inputs.eligibleChildren), 0, 6);
  const paidChildrenCount = inputs.applyTwoChildLimit
    ? Math.min(childrenCount, 2)
    : childrenCount;

  // 1. Standard Allowance
  let standardAllowance = t.standardSingle25Plus;
  if (inputs.householdType === 'single_under_25') {
    standardAllowance = t.standardSingleUnder25;
  } else if (inputs.householdType === 'couple_under_25') {
    standardAllowance = t.standardCoupleUnder25;
  } else if (inputs.householdType === 'couple_25_plus') {
    standardAllowance = t.standardCouple25Plus;
  }

  // 2. Child Element
  let childElement = 0;
  if (paidChildrenCount > 0) {
    if (inputs.firstChildPreApril2017) {
      childElement =
        t.childElementFirstPre2017 +
        Math.max(0, paidChildrenCount - 1) * t.childElementStandard;
    } else {
      childElement = paidChildrenCount * t.childElementStandard;
    }
  }

  // 3. Housing Element
  const housingElement = inputs.receivesHousingElement
    ? Math.max(0, inputs.monthlyEligibleRentOrLha)
    : 0;

  // 4. LCWRA & Carer Elements
  const lcwraElement = inputs.hasLcwra ? Math.max(0, t.lcwraElement) : 0;
  const carerElement = inputs.hasCarerElement ? Math.max(0, t.carerElement) : 0;

  // 5. Earned income calculation
  const weeklyHours = Math.max(0, weeklyHoursOverride ?? inputs.targetWeeklyHours);
  let monthlyGrossEarnings = 0;
  let monthlyIncomeTax = 0;
  let monthlyNationalInsurance = 0;
  let monthlyPensionContribution = 0;
  let netTakeHomePay = 0;

  if (inputs.incomeMode === 'hours_rate') {
    monthlyGrossEarnings = (weeklyHours * Math.max(0, inputs.hourlyWage) * 52) / 12;
    monthlyPensionContribution = monthlyGrossEarnings * (pensionPct / 100);
    const taxableMonthly = Math.max(
      0,
      monthlyGrossEarnings - monthlyPensionContribution
    );
    monthlyIncomeTax = computeMonthlyIncomeTax(taxableMonthly, inputs.nation);
    monthlyNationalInsurance =
      computeMonthlyNationalInsurance(monthlyGrossEarnings);
    netTakeHomePay = Math.max(
      0,
      monthlyGrossEarnings -
        monthlyIncomeTax -
        monthlyNationalInsurance -
        monthlyPensionContribution
    );
  } else {
    const rawNet = Math.max(
      0,
      directNetOverride ?? inputs.targetDirectNetMonthly
    );
    monthlyPensionContribution = rawNet * (pensionPct / 100);
    netTakeHomePay = Math.max(0, rawNet - monthlyPensionContribution);
    monthlyGrossEarnings = rawNet;
  }

  // 6. Childcare Element (only applies when in paid work > £0 and has children)
  const hasPaidWork =
    inputs.incomeMode === 'hours_rate'
      ? weeklyHours > 0 && inputs.hourlyWage > 0
      : netTakeHomePay > 0 || monthlyPensionContribution > 0;

  const effectiveChildcareCost =
    hasPaidWork && childrenCount > 0
      ? Math.max(0, inputs.monthlyChildcareCost)
      : 0;

  let childcareElement = 0;
  if (effectiveChildcareCost > 0) {
    const childcareCap =
      childrenCount >= 2
        ? t.childcareMaxTwoPlusChildren
        : t.childcareMaxOneChild;
    childcareElement = Math.min(
      childcareCap,
      effectiveChildcareCost * (clamp(t.childcarePct, 0, 100) / 100)
    );
  }

  // 7. Maximum UC Award
  const maximumUcAward =
    standardAllowance +
    childElement +
    housingElement +
    childcareElement +
    lcwraElement +
    carerElement;

  // 8. Work Allowance eligibility (children or LCW/LCWRA)
  const eligibleForWorkAllowance =
    childrenCount > 0 || inputs.hasLcwra || inputs.hasLcw;
  const applicableWorkAllowance = eligibleForWorkAllowance
    ? inputs.receivesHousingElement
      ? Math.max(0, t.workAllowanceWithHousing)
      : Math.max(0, t.workAllowanceNoHousing)
    : 0;

  // 9. 55% Taper deduction
  const ucComputableEarnedIncome = netTakeHomePay;
  const excessEarningsOverAllowance = Math.max(
    0,
    ucComputableEarnedIncome - applicableWorkAllowance
  );
  const taperFraction = clamp(t.taperRatePct, 0, 100) / 100;
  const ucTaperDeduction = excessEarningsOverAllowance * taperFraction;
  const finalMonthlyUcPayment = Math.max(0, maximumUcAward - ucTaperDeduction);

  // 10. Net Childcare Out-of-Pocket & Household Disposable Income
  const netChildcareOutOfPocket = Math.max(
    0,
    effectiveChildcareCost - childcareElement
  );
  const totalNetHouseholdDisposableIncome =
    netTakeHomePay + finalMonthlyUcPayment - netChildcareOutOfPocket;

  // 11. Pension UC Recovery & Tax Savings (compared to 0% pension)
  let pensionUcRecoveryAmount = 0;
  let pensionTaxNiSavingsAmount = 0;
  if (pensionPct > 0 && monthlyPensionContribution > 0) {
    const zeroPensionGross = monthlyGrossEarnings;
    let zeroPensionTax = 0;
    let zeroPensionNet = zeroPensionGross;
    if (inputs.incomeMode === 'hours_rate') {
      zeroPensionTax = computeMonthlyIncomeTax(zeroPensionGross, inputs.nation);
      const zeroPensionNi = computeMonthlyNationalInsurance(zeroPensionGross);
      zeroPensionNet = Math.max(
        0,
        zeroPensionGross - zeroPensionTax - zeroPensionNi
      );
      pensionTaxNiSavingsAmount = Math.max(0, zeroPensionTax - monthlyIncomeTax);
    }
    const zeroPensionExcess = Math.max(
      0,
      zeroPensionNet - applicableWorkAllowance
    );
    const zeroPensionTaper = zeroPensionExcess * taperFraction;
    const zeroPensionUc = Math.max(0, maximumUcAward - zeroPensionTaper);
    pensionUcRecoveryAmount = Math.max(
      0,
      finalMonthlyUcPayment - zeroPensionUc
    );
  }

  // 12. Administrative Earnings Threshold (AET)
  const isCouple =
    inputs.householdType === 'couple_25_plus' ||
    inputs.householdType === 'couple_under_25';
  const aetThreshold = isCouple ? t.aetCouple : t.aetSingle;
  const aetStatus: 'intensive' | 'light_touch' =
    monthlyGrossEarnings >= aetThreshold ? 'light_touch' : 'intensive';

  // 13. Marginal next-hour gain & EMTR%
  let marginalNextHourGross = 0;
  let marginalNextHourNetGain = 0;
  let marginalEffectiveTaxRatePct = 0;

  if (inputs.incomeMode === 'hours_rate' && inputs.hourlyWage > 0) {
    const plusOneHourMonthlyGross = (1 * inputs.hourlyWage * 52) / 12;
    const plusOneGross = monthlyGrossEarnings + plusOneHourMonthlyGross;
    const plusOnePension = plusOneGross * (pensionPct / 100);
    const plusOneTax = computeMonthlyIncomeTax(
      Math.max(0, plusOneGross - plusOnePension),
      inputs.nation
    );
    const plusOneNi = computeMonthlyNationalInsurance(plusOneGross);
    const plusOneTakeHome = Math.max(
      0,
      plusOneGross - plusOneTax - plusOneNi - plusOnePension
    );
    const plusOneExcess = Math.max(0, plusOneTakeHome - applicableWorkAllowance);
    const plusOneUc = Math.max(0, maximumUcAward - plusOneExcess * taperFraction);

    // For marginal next hour when already working, childcare stays constant unless stepping from 0h -> 1h
    const plusOneChildcareOutOfPocket =
      weeklyHours === 0 && childrenCount > 0
        ? Math.max(
            0,
            inputs.monthlyChildcareCost -
              Math.min(
                childrenCount >= 2
                  ? t.childcareMaxTwoPlusChildren
                  : t.childcareMaxOneChild,
                inputs.monthlyChildcareCost *
                  (clamp(t.childcarePct, 0, 100) / 100)
              )
          )
        : netChildcareOutOfPocket;

    const plusOneDisposable =
      plusOneTakeHome + plusOneUc - plusOneChildcareOutOfPocket;
    const deltaDisposable =
      plusOneDisposable - totalNetHouseholdDisposableIncome;
    marginalNextHourGross = inputs.hourlyWage;
    marginalNextHourNetGain = deltaDisposable / (52 / 12);
    marginalEffectiveTaxRatePct = clamp(
      (1 - deltaDisposable / plusOneHourMonthlyGross) * 100,
      -50,
      120
    );
  } else {
    // Direct net mode: test +£100/month net earnings
    const stepNet = 100;
    const stepPension = stepNet * (pensionPct / 100);
    const nextNet = Math.max(0, netTakeHomePay + (stepNet - stepPension));
    const nextExcess = Math.max(0, nextNet - applicableWorkAllowance);
    const nextUc = Math.max(0, maximumUcAward - nextExcess * taperFraction);
    const deltaDisposable = nextNet + nextUc - (netTakeHomePay + finalMonthlyUcPayment);
    marginalEffectiveTaxRatePct = clamp(
      (1 - deltaDisposable / stepNet) * 100,
      0,
      100
    );
  }

  const zeroUcNetEarningsPoint =
    taperFraction > 0
      ? applicableWorkAllowance + maximumUcAward / taperFraction
      : 0;

  return {
    weeklyHours,
    monthlyGrossEarnings,
    monthlyIncomeTax,
    monthlyNationalInsurance,
    monthlyPensionContribution,
    netTakeHomePay,
    ucComputableEarnedIncome,
    standardAllowance,
    childElement,
    housingElement,
    childcareElement,
    lcwraElement,
    carerElement,
    maximumUcAward,
    eligibleForWorkAllowance,
    applicableWorkAllowance,
    excessEarningsOverAllowance,
    ucTaperDeduction,
    finalMonthlyUcPayment,
    netChildcareOutOfPocket,
    totalNetHouseholdDisposableIncome,
    pensionUcRecoveryAmount,
    pensionTaxNiSavingsAmount,
    aetThreshold,
    aetStatus,
    marginalNextHourGross,
    marginalNextHourNetGain,
    marginalEffectiveTaxRatePct,
    zeroUcNetEarningsPoint,
  };
}

export function computeTwoPaydaySimulation(
  inputs: UcSimulatorInputs,
  normalResult: UcScenarioResult
): TwoPaydaySimulationResult {
  const t = inputs.thresholds;
  const active =
    inputs.simulateTwoPaydaysInPeriod || inputs.payFrequency !== 'monthly';

  // Determine single payday gross
  let singlePaydayGross = 0;
  if (inputs.incomeMode === 'hours_rate') {
    const weeksPerPayday =
      inputs.payFrequency === 'fortnightly' ? 2 : 4;
    singlePaydayGross =
      inputs.targetWeeklyHours * Math.max(0, inputs.hourlyWage) * weeksPerPayday;
  } else {
    // Convert monthly target direct net into approximate payday amount
    singlePaydayGross =
      inputs.payFrequency === 'fortnightly'
        ? (inputs.targetDirectNetMonthly * 12) / 26
        : (inputs.targetDirectNetMonthly * 12) / 13;
  }

  const twoPaydayPeriodGross = singlePaydayGross * 2;
  const pensionPct = clamp(inputs.pensionContributionPct, 0, 60);
  const twoPaydayPension = twoPaydayPeriodGross * (pensionPct / 100);

  let twoPaydayIncomeTax = 0;
  let twoPaydayNi = 0;
  if (inputs.incomeMode === 'hours_rate') {
    // PAYE tax & NI apply per payday, so 2 paydays in one assessment period double the payday deductions
    const singleTaxable = Math.max(
      0,
      singlePaydayGross - singlePaydayGross * (pensionPct / 100)
    );
    const annualizedSingleTax =
      computeMonthlyIncomeTax(
        (singleTaxable * (inputs.payFrequency === 'fortnightly' ? 26 : 13)) / 12,
        inputs.nation
      ) * 12;
    const singlePaydayTax =
      annualizedSingleTax / (inputs.payFrequency === 'fortnightly' ? 26 : 13);

    const annualizedSingleNi =
      computeMonthlyNationalInsurance(
        (singlePaydayGross *
          (inputs.payFrequency === 'fortnightly' ? 26 : 13)) /
          12
      ) * 12;
    const singlePaydayNi =
      annualizedSingleNi / (inputs.payFrequency === 'fortnightly' ? 26 : 13);

    twoPaydayIncomeTax = singlePaydayTax * 2;
    twoPaydayNi = singlePaydayNi * 2;
  }

  const twoPaydayComputableNet = Math.max(
    0,
    twoPaydayPeriodGross - twoPaydayIncomeTax - twoPaydayNi - twoPaydayPension
  );

  const taperFraction = clamp(t.taperRatePct, 0, 100) / 100;
  const twoPaydayExcess = Math.max(
    0,
    twoPaydayComputableNet - normalResult.applicableWorkAllowance
  );
  const twoPaydayUcPayment = Math.max(
    0,
    normalResult.maximumUcAward - twoPaydayExcess * taperFraction
  );
  const ucDropVsNormalMonth = Math.max(
    0,
    normalResult.finalMonthlyUcPayment - twoPaydayUcPayment
  );

  const surplusCutoff =
    normalResult.zeroUcNetEarningsPoint +
    Math.max(0, t.surplusEarningsThreshold);
  const surplusCarryoverAmount = Math.max(
    0,
    twoPaydayComputableNet - surplusCutoff
  );

  return {
    active,
    payFrequency: inputs.payFrequency,
    singlePaydayGross,
    twoPaydayPeriodGross,
    twoPaydayIncomeTax,
    twoPaydayNi,
    twoPaydayPension,
    twoPaydayComputableNet,
    twoPaydayUcPayment,
    ucDropVsNormalMonth,
    surplusEarningsTriggered: surplusCarryoverAmount > 0,
    surplusCarryoverAmount,
  };
}

export function computeComparisonSummary(
  inputs: UcSimulatorInputs
): UcComparisonSummary {
  const current = computeSingleScenario(
    inputs,
    inputs.currentWeeklyHours,
    inputs.currentDirectNetMonthly
  );
  const target = computeSingleScenario(
    inputs,
    inputs.targetWeeklyHours,
    inputs.targetDirectNetMonthly
  );

  const deltaGrossMonthly =
    target.monthlyGrossEarnings - current.monthlyGrossEarnings;
  const deltaNetTakeHome = target.netTakeHomePay - current.netTakeHomePay;
  const deltaUcPayment =
    target.finalMonthlyUcPayment - current.finalMonthlyUcPayment;
  const deltaChildcareOutOfPocket =
    target.netChildcareOutOfPocket - current.netChildcareOutOfPocket;
  const deltaDisposableIncome =
    target.totalNetHouseholdDisposableIncome -
    current.totalNetHouseholdDisposableIncome;

  const incrementalEffectiveMarginalRatePct =
    Math.abs(deltaGrossMonthly) > 0.01
      ? clamp(
          (1 - deltaDisposableIncome / deltaGrossMonthly) * 100,
          -100,
          150
        )
      : target.marginalEffectiveTaxRatePct;

  const deltaWeeklyHours = inputs.targetWeeklyHours - inputs.currentWeeklyHours;
  const deltaMonthlyHours = (deltaWeeklyHours * 52) / 12;
  const incrementalNetGainPerExtraHour =
    inputs.incomeMode === 'hours_rate' && Math.abs(deltaMonthlyHours) > 0.01
      ? deltaDisposableIncome / deltaMonthlyHours
      : target.marginalNextHourNetGain;

  const twoPaydaySimulation = computeTwoPaydaySimulation(inputs, target);

  return {
    current,
    target,
    deltaGrossMonthly,
    deltaNetTakeHome,
    deltaUcPayment,
    deltaChildcareOutOfPocket,
    deltaDisposableIncome,
    incrementalEffectiveMarginalRatePct,
    incrementalNetGainPerExtraHour,
    twoPaydaySimulation,
  };
}

export const STEPPED_WEEKLY_HOURS = [0, 8, 16, 24, 30, 37.5, 45];

export function computeSteppedHoursTable(
  inputs: UcSimulatorInputs
): SteppedHoursRow[] {
  return STEPPED_WEEKLY_HOURS.map((hours) => {
    const res = computeSingleScenario(inputs, hours);
    return {
      weeklyHours: hours,
      monthlyGross: res.monthlyGrossEarnings,
      netTakeHome: res.netTakeHomePay,
      ucPayment: res.finalMonthlyUcPayment,
      netChildcareOutOfPocket: res.netChildcareOutOfPocket,
      totalDisposableIncome: res.totalNetHouseholdDisposableIncome,
      effectiveMarginalRatePct: res.marginalEffectiveTaxRatePct,
      netGainPerExtraHour: res.marginalNextHourNetGain,
      aetStatus: res.aetStatus,
    };
  });
}

export function formatGbp(amount: number, decimals = 2): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  const sign = safe < 0 ? '-' : '';
  return `${sign}£${Math.abs(safe).toLocaleString('en-GB', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
}

export function encodeStateToHash(inputs: UcSimulatorInputs): string {
  const json = JSON.stringify(inputs);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodeStateFromHash(hashVal: string): UcSimulatorInputs | null {
  try {
    let b64 = hashVal.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json) as Partial<UcSimulatorInputs>;
    if (!parsed || typeof parsed !== 'object') return null;
    return {
      ...DEFAULT_INPUTS,
      ...parsed,
      thresholds: {
        ...DEFAULT_THRESHOLDS_2026,
        ...(parsed.thresholds || {}),
      },
    };
  } catch {
    return null;
  }
}
