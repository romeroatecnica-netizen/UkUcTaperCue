import {CANONICAL_URL} from '../config/seo';
import {ScenarioPresetId} from './ucTaperEngine';

export type SupportedLang =
  | 'en'
  | 'es'
  | 'fr'
  | 'de'
  | 'pt'
  | 'ar'
  | 'hi'
  | 'ru'
  | 'zh'
  | 'ja';

export interface LangOption {
  code: SupportedLang;
  shortLabel: string;
  nativeName: string;
  htmlLang: string;
  dir: 'ltr' | 'rtl';
}

export const LANG_OPTIONS: LangOption[] = [
  {code: 'en', shortLabel: 'EN-GB', nativeName: 'English (UK)', htmlLang: 'en-GB', dir: 'ltr'},
  {code: 'es', shortLabel: 'ES', nativeName: 'Español', htmlLang: 'es', dir: 'ltr'},
  {code: 'fr', shortLabel: 'FR', nativeName: 'Français', htmlLang: 'fr', dir: 'ltr'},
  {code: 'de', shortLabel: 'DE', nativeName: 'Deutsch', htmlLang: 'de', dir: 'ltr'},
  {code: 'pt', shortLabel: 'PT', nativeName: 'Português', htmlLang: 'pt', dir: 'ltr'},
  {code: 'ar', shortLabel: 'AR', nativeName: 'العربية', htmlLang: 'ar', dir: 'rtl'},
  {code: 'hi', shortLabel: 'HI', nativeName: 'हिन्दी', htmlLang: 'hi', dir: 'ltr'},
  {code: 'ru', shortLabel: 'RU', nativeName: 'Русский', htmlLang: 'ru', dir: 'ltr'},
  {code: 'zh', shortLabel: 'ZH', nativeName: '中文', htmlLang: 'zh', dir: 'ltr'},
  {code: 'ja', shortLabel: 'JA', nativeName: '日本語', htmlLang: 'ja', dir: 'ltr'},
];

export interface TranslationPack {
  seoTitle: string;
  seoDescription: string;
  navSimulator: string;
  navComparator: string;
  navTable: string;
  navGuide: string;
  navFaq: string;
  backToHubLabel: string;
  printA4: string;
  heroTitle: string;
  heroSubtitle: string;
  privacyLine: string;
  presetHeading: string;
  presets: Record<ScenarioPresetId, {title: string; subtitle: string}>;
  householdSection: string;
  householdTypeLabel: string;
  householdOptions: {
    single_25_plus: string;
    single_under_25: string;
    couple_25_plus: string;
    couple_under_25: string;
  };
  nationLabel: string;
  nationOptions: {
    england_wales: string;
    scotland: string;
    northern_ireland: string;
  };
  childrenLabel: string;
  twoChildLimitLabel: string;
  firstChildPre2017Label: string;
  lcwraLabel: string;
  lcwLabel: string;
  carerLabel: string;
  housingAndChildcareSection: string;
  receivesHousingLabel: string;
  monthlyRentLhaLabel: string;
  monthlyChildcareLabel: string;
  earningsAndHoursSection: string;
  incomeModeLabel: string;
  incomeModeHours: string;
  incomeModeDirect: string;
  currentHoursLabel: string;
  targetHoursLabel: string;
  hourlyWageLabel: string;
  useNlwButton: string;
  currentDirectNetLabel: string;
  targetDirectNetLabel: string;
  pensionPctLabel: string;
  payFrequencyLabel: string;
  payFrequencies: {
    monthly: string;
    four_weekly: string;
    fortnightly: string;
  };
  simulateTwoPaydaysLabel: string;
  thresholdsSection: string;
  thresholdsToggleShow: string;
  thresholdsToggleHide: string;
  resetThresholds: string;
  workAllowanceHousingLabel: string;
  workAllowanceNoHousingLabel: string;
  taperRateLabel: string;
  aetSingleLabel: string;
  aetCoupleLabel: string;
  surplusThresholdLabel: string;
  notesLabel: string;
  notesPlaceholder: string;
  kpiMaxUcAward: string;
  kpiWorkAllowance: string;
  kpiWorkAllowanceEligible: string;
  kpiWorkAllowanceNone: string;
  kpiTaperDeduction: string;
  kpiEstimatedUc: string;
  kpiEmtr: string;
  kpiNetPerExtraHour: string;
  kpiTargetDisposable: string;
  kpiPensionUcSaved: string;
  comparatorTitle: string;
  comparatorSubtitle: string;
  colMetric: string;
  colCurrent: string;
  colTarget: string;
  colDifference: string;
  rowWeeklyHours: string;
  rowMonthlyGross: string;
  rowIncomeTaxNi: string;
  rowPension: string;
  rowTakeHome: string;
  rowUcPayment: string;
  rowNetChildcare: string;
  rowDisposableTotal: string;
  aetAlertTitle: string;
  aetIntensiveLabel: string;
  aetLightTouchLabel: string;
  twoPaydayCardTitle: string;
  twoPaydaySingleGross: string;
  twoPaydayPeriodGross: string;
  twoPaydayUcResult: string;
  twoPaydayDrop: string;
  surplusTriggeredText: string;
  surplusClearText: string;
  scotlandNoteTitle: string;
  scotlandNoteBody: string;
  chartTitle: string;
  chartSubtitle: string;
  chartLegendTakeHome: string;
  chartLegendUc: string;
  chartLegendChildcare: string;
  chartLegendEmtr: string;
  schematicTitle: string;
  schematicStep1: string;
  schematicStep2: string;
  schematicStep3: string;
  schematicStep4: string;
  tableTitle: string;
  tableSubtitle: string;
  tableCols: {
    hours: string;
    gross: string;
    takeHome: string;
    uc: string;
    childcareOut: string;
    disposable: string;
    emtr: string;
    gainHr: string;
    aet: string;
  };
  actionsBar: {
    exportCsv: string;
    exportJson: string;
    importJson: string;
    copyLink: string;
    copied: string;
    whatsapp: string;
    resetAll: string;
  };
  printHeaderTitle: string;
  printGeneratedOn: string;
  editorialH2One: string;
  editorialH3One: string;
  editorialP1: string;
  editorialP2: string;
  editorialH2Two: string;
  editorialH3Two: string;
  editorialP3: string;
  editorialP4: string;
  editorialH2Three: string;
  editorialP5: string;
  editorialStepByStepTitle: string;
  editorialSteps: string[];
  editorialExamplesTitle: string;
  editorialExamples: Array<{title: string; summary: string}>;
  faqTitle: string;
  faqs: Array<{q: string; a: string}>;
  relatedToolsTitle: string;
  relatedToolsSubtitle: string;
  openToolLabel: string;
  aboutTitle: string;
  aboutP1: string;
  aboutP2: string;
  aboutMethodNote: string;
  legalNoticeTitle: string;
  legalNoticeBody: string;
  privacyTitle: string;
  privacyBody: string;
  privacyPolicyLinkLabel: string;
  cookiesTitle: string;
  cookiesBody: string;
  contactTitle: string;
  contactBody: string;
  hubLinkLabel: string;
  bannerText: string;
  bannerAccept: string;
  bannerDecline: string;
  disclaimerTitle: string;
  disclaimerText: string;
}

const EN_BASE: TranslationPack = {
  seoTitle: 'UkUcTaperCue – Universal Credit 55% Taper Rate & Work Allowance Simulator (2026/27)',
  seoDescription:
    'Simulate your 2026/27 UK Universal Credit payment with £427/£710 Work Allowance, 55% taper rate, effective marginal tax rate, extra hours comparator, pension offset, AET and two-payday checks.',
  navSimulator: 'Simulator',
  navComparator: 'Hours & Pension',
  navTable: 'Hours Table',
  navGuide: '2026/27 Guide',
  navFaq: 'FAQ',
  backToHubLabel: '← All tools · bastelar.com',
  printA4: 'Print A4 Summary',
  heroTitle: 'Universal Credit 55% Taper Rate, Work Allowance & Extra Hours Simulator',
  heroSubtitle:
    'Deterministic 2026/27 DWP & HMRC simulator comparing current vs. higher weekly hours, effective marginal tax rate, pension contribution UC recovery, AET thresholds, and 4-weekly two-payday Assessment Periods.',
  privacyLine:
    '100% browser-local execution · Zero backend or AI calls · Never enter NINO, UTR, real names, or bank details.',
  presetHeading: 'Quick Scenarios',
  presets: {
    single_parent_rent: {
      title: 'Single Parent · 1 Child + Rent',
      subtitle: '16h → 28h/wk · £427 Work Allowance',
    },
    couple_16_vs_30h: {
      title: 'Couple · 2 Children + Childcare',
      subtitle: '16h vs. 30h/wk · £1,597 AET Check',
    },
    nlw_hours_impact: {
      title: 'NLW Extra Hours · No Children',
      subtitle: '18h → 35h/wk · £0 Work Allowance (55% Taper)',
    },
    scotland_child_note: {
      title: 'Scotland · Pension & 4-Weekly Stress',
      subtitle: '8% Pension Offset · Two Paydays + SCP Note',
    },
  },
  householdSection: '1. Household Structure & Nation',
  householdTypeLabel: 'Household Composition (2026/27 Standard Allowance)',
  householdOptions: {
    single_25_plus: 'Single · Aged 25 or over (£424.90/mo)',
    single_under_25: 'Single · Under 25 (£338.58/mo)',
    couple_25_plus: 'Couple · One or both 25+ (£666.97/mo)',
    couple_under_25: 'Couple · Both under 25 (£528.34/mo)',
  },
  nationLabel: 'UK Nation (Tax & Regional Rules)',
  nationOptions: {
    england_wales: 'England / Wales (HMRC rUK bands)',
    scotland: 'Scotland (Scottish Income Tax + SCP note)',
    northern_ireland: 'Northern Ireland (HMRC bands)',
  },
  childrenLabel: 'Eligible Children (0–4)',
  twoChildLimitLabel: 'Apply two-child limit (caps Child Element at 2)',
  firstChildPre2017Label: 'First child born before 6 April 2017',
  lcwraLabel: 'LCWRA Element (Limited Capability for Work & Work-Related Activity)',
  lcwLabel: 'LCW status (triggers Work Allowance without LCWRA element)',
  carerLabel: 'Carer Element (35+ hrs/wk caring)',
  housingAndChildcareSection: '2. Housing (LHA) & 85% Childcare Element',
  receivesHousingLabel: 'Claim includes Housing Element (sets Work Allowance to £427 vs £710)',
  monthlyRentLhaLabel: 'Monthly Eligible Rent / LHA Cap (£)',
  monthlyChildcareLabel: 'Monthly Registered Childcare Cost (£)',
  earningsAndHoursSection: '3. Earnings, Extra Hours Comparator, Pension & Pay Cycle',
  incomeModeLabel: 'Earnings Input Method',
  incomeModeHours: 'Weekly Hours × Hourly Rate',
  incomeModeDirect: 'Direct Monthly Take-Home (£)',
  currentHoursLabel: 'Current Weekly Hours',
  targetHoursLabel: 'New / Target Weekly Hours',
  hourlyWageLabel: 'Hourly Pay Rate (£)',
  useNlwButton: 'Set NLW £12.71',
  currentDirectNetLabel: 'Current Monthly Take-Home (£)',
  targetDirectNetLabel: 'Target Monthly Take-Home (£)',
  pensionPctLabel: 'Employee Pension Contribution (%)',
  payFrequencyLabel: 'Pay Frequency',
  payFrequencies: {
    monthly: 'Monthly (12/yr)',
    four_weekly: '4-Weekly (13/yr)',
    fortnightly: 'Fortnightly (26/yr)',
  },
  simulateTwoPaydaysLabel: 'Simulate Two Paydays in One Assessment Period',
  thresholdsSection: 'Editable 2026/27 DWP / HMRC Thresholds',
  thresholdsToggleShow: 'Edit 2026/27 rates',
  thresholdsToggleHide: 'Hide 2026/27 rates',
  resetThresholds: 'Reset defaults',
  workAllowanceHousingLabel: 'Work Allowance (with Housing, £)',
  workAllowanceNoHousingLabel: 'Work Allowance (no Housing, £)',
  taperRateLabel: 'UC Taper Rate (%)',
  aetSingleLabel: 'AET Single (£/mo gross)',
  aetCoupleLabel: 'AET Couple (£/mo gross)',
  surplusThresholdLabel: 'Surplus Earnings Buffer (£)',
  notesLabel: 'Household Planning Notes (stored locally only)',
  notesPlaceholder: 'Optional note for your A4 summary (e.g. nursery days, shift pattern)...',
  kpiMaxUcAward: 'Maximum UC Award',
  kpiWorkAllowance: 'Work Allowance',
  kpiWorkAllowanceEligible: 'Eligible (children or LCW/LCWRA)',
  kpiWorkAllowanceNone: 'None (55% taper from £1)',
  kpiTaperDeduction: '55% Taper Deduction',
  kpiEstimatedUc: 'Estimated Monthly UC',
  kpiEmtr: 'Effective Marginal Rate',
  kpiNetPerExtraHour: 'Net Gain / Extra Hour',
  kpiTargetDisposable: 'Target Net Disposable',
  kpiPensionUcSaved: 'UC Saved via Pension',
  comparatorTitle: 'Current vs. Target Hours & Income Comparator',
  comparatorSubtitle: 'Side-by-side breakdown of gross pay, Tax/NI, pension offset, Universal Credit, and childcare out-of-pocket.',
  colMetric: 'Monthly Component',
  colCurrent: 'Current',
  colTarget: 'Target',
  colDifference: 'Net Change',
  rowWeeklyHours: 'Weekly Paid Hours',
  rowMonthlyGross: 'Monthly Gross Earnings',
  rowIncomeTaxNi: 'Income Tax + National Insurance',
  rowPension: 'Pension Contribution',
  rowTakeHome: 'Net Take-Home Pay (UC Computable)',
  rowUcPayment: 'Estimated Universal Credit Payment',
  rowNetChildcare: 'Childcare Paid Out-of-Pocket (15%+)',
  rowDisposableTotal: 'Final Household Disposable Income',
  aetAlertTitle: 'Administrative Earnings Threshold (AET)',
  aetIntensiveLabel: 'Intensive Work Search',
  aetLightTouchLabel: 'Light Touch Regime',
  twoPaydayCardTitle: 'Two-Payday Assessment Period & Surplus Earnings Simulator',
  twoPaydaySingleGross: 'Single Payday Gross',
  twoPaydayPeriodGross: 'Two Paydays Combined Gross',
  twoPaydayUcResult: 'UC Payment in Two-Payday Month',
  twoPaydayDrop: 'UC Drop vs. Standard Month',
  surplusTriggeredText: 'Surplus Earnings Rule Triggered: Excess over (£0-UC point + £2,500) carries forward to next Assessment Period:',
  surplusClearText: 'Surplus Earnings buffer (+£2,500 above £0-UC point) is not breached in this two-payday period.',
  scotlandNoteTitle: 'Scotland Universal Credit & Tax Notes',
  scotlandNoteBody:
    'Scottish Income Tax bands (19%/20%/21%/42%/45%/48%) are active in your calculation. Eligible families in Scotland with children under 16 can also claim Scottish Child Payment separately via Social Security Scotland without reducing UC, and may opt for Scottish Choices (direct landlord rent payments or twice-monthly UC).',
  chartTitle: 'Income Composition & Effective Marginal Tax Rate Curve',
  chartSubtitle: 'Monthly household disposable income across weekly working hours (Take-Home + UC − Net Childcare).',
  chartLegendTakeHome: 'Net Take-Home Pay',
  chartLegendUc: 'Universal Credit Payment',
  chartLegendChildcare: 'Net Childcare Out-of-Pocket',
  chartLegendEmtr: 'Effective Marginal Rate %',
  schematicTitle: 'How the 2026/27 Universal Credit 55% Taper Pipeline Works',
  schematicStep1: '1. Maximum UC Award',
  schematicStep2: '2. Work Allowance',
  schematicStep3: '3. 55% Taper Deduction',
  schematicStep4: '4. Net Household Income',
  tableTitle: 'Stepped Weekly Hours Sensitivity Table',
  tableSubtitle: 'Compare 0h to 45h/week at your hourly rate, showing exact UC taper impact, marginal rate, and AET crossing.',
  tableCols: {
    hours: 'Hours/wk',
    gross: 'Gross/mo',
    takeHome: 'Take-Home',
    uc: 'Monthly UC',
    childcareOut: 'Net Childcare',
    disposable: 'Household Net',
    emtr: 'EMTR %',
    gainHr: 'Gain/hr',
    aet: 'AET Status',
  },
  actionsBar: {
    exportCsv: 'Export CSV',
    exportJson: 'Export JSON',
    importJson: 'Import JSON',
    copyLink: 'Copy Share Link',
    copied: 'Link Copied',
    whatsapp: 'Share WhatsApp',
    resetAll: 'Reset Defaults',
  },
  printHeaderTitle: 'UkUcTaperCue — Universal Credit 2026/27 Assessment Summary (A4)',
  printGeneratedOn: 'Generated locally in browser',
  editorialH2One: 'How the 2026/27 Work Allowance (£427 / £710) and 55% Taper Rate Combine with Tax & NI',
  editorialH3One: 'Why your Effective Marginal Tax Rate reaches 68%–75% on extra hours',
  editorialP1:
    'Under 2026/27 Department for Work and Pensions (DWP) rules, Universal Credit is reduced by 55p for every £1 of net take-home earnings above your applicable Work Allowance. Households with dependent children or Limited Capability for Work (LCW/LCWRA) qualify for a monthly Work Allowance of £427 when the claim includes a Housing Element, or £710 without housing support. Households without children or LCW/LCWRA have a £0 Work Allowance, meaning the 55% taper applies from the very first £1 earned.',
  editorialP2:
    'Once annual earnings cross the £12,570 Personal Allowance and Class 1 National Insurance threshold, each extra £1 of gross pay loses 20p Income Tax (or 19%–21% in Scotland) plus 8p National Insurance, leaving 72p of net pay. DWP then deducts 55% of that 72p (39.6p), leaving 32.4p in your pocket—an Effective Marginal Tax Rate (EMTR) of 67.6%. Factoring in employee pension contributions or the unsubsidised 15% share of childcare costs shifts your real net gain per extra hour further.',
  editorialH2Two: 'Extra Hours, 85% Childcare, Pension Recovery, AET & Two-Payday Traps',
  editorialH3Two: 'Using pension contributions and guarding against 4-weekly double paydays',
  editorialP3:
    'Because DWP calculates the 55% taper on net earnings after Income Tax, National Insurance, and 100% of employee pension contributions, raising your workplace or private pension contribution lowers computable UC earnings pound-for-pound. In the 55% taper zone, every £100 contributed to a pension recovers £55 of Universal Credit alongside Income Tax relief.',
  editorialP4:
    'Watch two calendar thresholds closely: first, the Administrative Earnings Threshold (AET) of £991/month (single) or £1,597/month (couple), which moves claimants from Intensive Work Search to Light Touch conditionality. Second, workers paid 4-weekly or fortnightly periodically receive two paydays inside one monthly Assessment Period. Both paycheques count together, cutting UC sharply and—if net earnings exceed the £0-UC point by more than £2,500—triggering Surplus Earnings carryover into the following month.',
  editorialH2Three: 'UK Nations, Stepped Sensitivity Table, CSV/JSON Export & Clean A4 Printing',
  editorialP5:
    'Select England/Wales, Scotland, or Northern Ireland to apply the matching Income Tax bands and view Scotland-specific notes (Scottish Child Payment and Scottish Choices). Use the stepped hours table to spot sweet spots before committing to extra shifts, export your figures to CSV or JSON, share an encoded #uc= link with an adviser, or print a clean A4 summary sheet without menus.',
  editorialStepByStepTitle: 'Step-by-Step Practical Walkthrough',
  editorialSteps: [
    'Select your household structure, UK nation (England/Wales, Scotland, or Northern Ireland), eligible children, and whether you claim LCW/LCWRA or the Carer Element to set your Maximum UC Award and Work Allowance (£427, £710, or £0).',
    'Enter eligible monthly rent (or Local Housing Allowance cap) and registered childcare costs so the 85% Childcare Element and net out-of-pocket childcare share are factored in automatically.',
    'Compare your current weekly hours against a target shift pattern (or direct monthly take-home pay), adjust your employee pension percentage, and toggle 4-weekly or fortnightly pay to stress-test a two-payday Assessment Period.',
    'Inspect the side-by-side comparator, stepped hours table, and SVG chart to see your real net gain per extra hour, Effective Marginal Tax Rate (EMTR), AET conditionality status, and any £2,500 Surplus Earnings carryover.',
  ],
  editorialExamplesTitle: 'Worked Practical Examples (2026/27)',
  editorialExamples: [
    {
      title: 'Example 1 · Single parent with 1 child & rent stepping from 16h to 28h/wk at £12.71/hr',
      summary:
        'With a Housing Element included, the £427/month Work Allowance protects the first £427 of net pay. Moving from 16h to 28h crosses the £991 single AET into Light Touch conditionality, while Income Tax (20%), NI (8%), and the 55% UC taper combine to an EMTR near 67.6%—leaving roughly £4.12 net gain per extra hour worked.',
    },
    {
      title: 'Example 2 · Using a 5%–8% workplace pension contribution in the 55% taper band',
      summary:
        'Because DWP deducts 100% of employee pension contributions before applying the 55% taper, directing £100/month into a pension reduces net take-home pay far less than £100: you recover £55 in Universal Credit plus Income Tax relief, making pension saving significantly cheaper inside UC.',
    },
    {
      title: 'Example 3 · 4-weekly pay hitting two paydays in one Assessment Period',
      summary:
        'A worker paid every 4 weeks receives 13 paydays a year across 12 UC Assessment Periods. In the double-payday month, both payslips count against a single Work Allowance, sharply lowering UC—and if combined net pay exceeds the £0-UC point by more than £2,500, the surplus carries forward into the next month.',
    },
  ],
  faqTitle: 'Frequently Asked Questions (2026/27 Universal Credit Taper & Paydays)',
  faqs: [
    {
      q: 'Who qualifies for the £427 or £710 Universal Credit Work Allowance?',
      a: 'You qualify for a Work Allowance if you (or your partner on a joint claim) are responsible for at least one child or qualifying young person, or have Limited Capability for Work (LCW or LCWRA). The £427/month rate applies if your UC award includes a Housing Element; £710/month applies if it does not.',
    },
    {
      q: 'Why does a 4-weekly salary cause a £0 Universal Credit month once a year?',
      a: 'Universal Credit uses fixed monthly Assessment Periods, whereas 4-weekly pay occurs 13 times per year. Once a year (or twice for fortnightly pay), two paydays fall inside the same Assessment Period. DWP’s RTI feed counts both paydays together against a single Work Allowance.',
    },
    {
      q: 'How does the £2,500 Surplus Earnings rule work?',
      a: 'If your net earnings in an Assessment Period exceed the point where your UC award reaches £0 by more than £2,500, the excess above that £2,500 buffer is carried forward as deemed earnings into the next Assessment Period.',
    },
    {
      q: 'Does this simulator send my household or income data to a server?',
      a: 'No. UkUcTaperCue runs 100% locally in your browser using deterministic TypeScript formulas, saves only in your own browser localStorage, and never asks for NINO, UTR, names, or bank details.',
    },
  ],
  relatedToolsTitle: 'Related Tools in bastelar.com',
  relatedToolsSubtitle:
    'Explore companion UK personal-finance guides and simulators from the bastelar.com catalogue.',
  openToolLabel: 'Open guide',
  aboutTitle: 'About bastelar.com & Methodology',
  aboutP1:
    'bastelar.com is an independent editorial and web-utility catalogue focused on practical personal-finance, household-budgeting, and administrative decision guides built to run transparently inside the browser.',
  aboutP2:
    'Every UK guide is reviewed against published DWP Universal Credit elements, Work Allowance thresholds, AET limits, Surplus Earnings rules, and HMRC/Revenue Scotland Income Tax and National Insurance bands, with editable parameters so you can audit every figure.',
  aboutMethodNote:
    'Methodological note: UkUcTaperCue is an orientative educational simulator executed 100% locally in your browser. It does not provide binding official, legal, or regulated financial advice; always verify final entitlements with DWP or an accredited UK benefits adviser.',
  legalNoticeTitle: 'Legal Notice',
  legalNoticeBody:
    'Published by Bastelar Digital (bastelar.com). Contact responsible editorial team at contacto@bastelar.com. All content and interactive models are provided for educational orientation without warranty of official determination.',
  privacyTitle: 'Privacy Policy (Zero-Upload Local Execution)',
  privacyBody:
    'This tool processes every scenario exclusively in your browser memory and does not transmit household, wage, or childcare data to any backend server. There are no active advertising networks, no third-party ad cookies, and no tracking scripts enabled.',
  privacyPolicyLinkLabel: 'Full Privacy Policy',
  cookiesTitle: 'Cookies & Local Storage Policy',
  cookiesBody:
    'UkUcTaperCue does not set third-party advertising or tracking cookies. It only uses strictly technical browser localStorage to remember your language preference and current scenario inputs on your own device; you can clear them at any time via Reset Defaults or browser settings.',
  contactTitle: 'Contact & Privacy Rights',
  contactBody:
    'For editorial corrections, technical support, suggestions, or data-privacy enquiries, write directly to contacto@bastelar.com.',
  hubLinkLabel: 'bastelar.com Catalogue',
  bannerText:
    'We only use technical local storage for your preferences. If optional analytics are ever enabled, you can accept or decline them here.',
  bannerAccept: 'Accept',
  bannerDecline: 'Technical only',
  disclaimerTitle: 'Transparent Educational & Privacy Notice',
  disclaimerText:
    '100% client-side Universal Credit (UC) 2026/27 taper rate (55%) & Work Allowance (£427 / £710) simulator modeling Maximum UC Award (Standard, Child, Housing/LHA, 85% Childcare, LCWRA/Carer elements), earned income from weekly hours × hourly rate or direct take-home pay, Income Tax, National Insurance, pension contribution offset, Effective Marginal Tax Rate, current vs. higher-hours comparison, AET threshold (£991 single / £1,597 couple), two-payday Assessment Period & £2,500 Surplus Earnings check, Scotland/nations notes, stepped hours/earnings table, SVG chart, CSV/JSON export, shareable links, and clean A4 summary sheet. Educational benefit-planning utility only — DWP Universal Credit rates, Work Allowances, LHA caps, childcare limits, AET thresholds, Surplus Earnings rules, and HMRC tax/NI bands depend on official 2026/27 regulations and household circumstances; verify exact entitlements with DWP or an accredited UK benefits adviser. Never enter NINO, UTR, real names, exact addresses, bank details/sort codes, or login credentials. All scenarios, notes, and shared links run locally in your browser without a backend or external API calls.',
};

const ES_PACK: TranslationPack = {
  ...EN_BASE,
  seoTitle: 'UkUcTaperCue – Simulador Universal Credit Reino Unido 2026/27 (Taper 55%, Work Allowance £427/£710)',
  seoDescription:
    'Calcula tu Universal Credit 2026/27 en Reino Unido: Work Allowance £427/£710, recorte taper 55%, tasa marginal real, horas extra, aportación a pensión, AET y doble nómina.',
  navSimulator: 'Simulador',
  navComparator: 'Horas y Pensión',
  navTable: 'Tabla de Horas',
  navGuide: 'Guía 2026/27',
  navFaq: 'FAQ',
  backToHubLabel: '← Volver al catálogo · bastelar.com',
  printA4: 'Imprimir A4',
  heroTitle: 'Simulador Universal Credit (55% Taper Rate, Work Allowance y Horas Extra 2026/27)',
  heroSubtitle:
    'Simulador y comparador determinista DWP/HMRC 2026/27 para evaluar horas actuales frente a subir jornada, tasa marginal efectiva real, recuperación de UC vía pensión, umbrales AET y doble nómina en un Assessment Period.',
  privacyLine:
    '100 % ejecutado en tu navegador · Sin servidor ni llamadas externas · Nunca introduzcas NINO, UTR, nombres reales ni datos bancarios.',
  presetHeading: 'Escenarios Rápidos',
  presets: {
    single_parent_rent: {
      title: 'Monoparental · 1 Hijo + Alquiler',
      subtitle: '16h → 28h/sem · Work Allowance £427',
    },
    couple_16_vs_30h: {
      title: 'Pareja · 2 Hijos + Guardería',
      subtitle: '16h vs. 30h/sem · Control AET £1,597',
    },
    nlw_hours_impact: {
      title: 'Salario Mínimo NLW · Sin Hijos',
      subtitle: '18h → 35h/sem · £0 Work Allowance (Taper 55%)',
    },
    scotland_child_note: {
      title: 'Escocia · Pensión y Doble Nómina',
      subtitle: 'Pensión 8% · Pago cada 4 semanas + Nota SCP',
    },
  },
  householdSection: '1. Estructura del Hogar y Nación',
  householdTypeLabel: 'Composición del Hogar (Standard Allowance 2026/27)',
  householdOptions: {
    single_25_plus: 'Individual · 25 años o más (£424.90/mes)',
    single_under_25: 'Individual · Menor de 25 años (£338.58/mes)',
    couple_25_plus: 'Pareja · Al menos uno 25+ (£666.97/mes)',
    couple_under_25: 'Pareja · Ambos menores de 25 (£528.34/mes)',
  },
  nationLabel: 'Nación del Reino Unido (Tramos fiscales y reglas)',
  nationOptions: {
    england_wales: 'Inglaterra / Gales (tramos HMRC)',
    scotland: 'Escocia (IRPF escocés + nota SCP)',
    northern_ireland: 'Irlanda del Norte (tramos HMRC)',
  },
  childrenLabel: 'Hijos elegibles (0–4)',
  twoChildLimitLabel: 'Aplicar límite de 2 hijos (Two-Child Limit)',
  firstChildPre2017Label: 'Primer hijo nacido antes del 6 de abril de 2017',
  lcwraLabel: 'Elemento LCWRA (Capacidad limitada para el trabajo)',
  lcwLabel: 'Estatus LCW (activa Work Allowance sin pago LCWRA)',
  carerLabel: 'Elemento Cuidador / Carer (35+ h/sem)',
  housingAndChildcareSection: '2. Vivienda (LHA) y Guardería (85% Childcare)',
  receivesHousingLabel: 'Incluye Housing Element (Work Allowance £427 vs £710)',
  monthlyRentLhaLabel: 'Alquiler elegible o tope LHA mensual (£)',
  monthlyChildcareLabel: 'Coste mensual de guardería registrada (£)',
  earningsAndHoursSection: '3. Ingresos, Comparador de Horas, Pensión y Pagos',
  incomeModeLabel: 'Modo de cálculo de ingresos',
  incomeModeHours: 'Horas semanales × Tarifa/hora',
  incomeModeDirect: 'Salario neto mensual directo (£)',
  currentHoursLabel: 'Horas semanales actuales',
  targetHoursLabel: 'Nuevas horas semanales objetivo',
  hourlyWageLabel: 'Tarifa bruta por hora (£)',
  useNlwButton: 'Usar NLW £12.71',
  currentDirectNetLabel: 'Neto mensual actual (£)',
  targetDirectNetLabel: 'Neto mensual objetivo (£)',
  pensionPctLabel: 'Aportación a pensión empleado (%)',
  payFrequencyLabel: 'Frecuencia de cobro',
  payFrequencies: {
    monthly: 'Mensual (12/año)',
    four_weekly: 'Cada 4 semanas (13/año)',
    fortnightly: 'Quincenal (26/año)',
  },
  simulateTwoPaydaysLabel: 'Simular doble nómina en un mismo Assessment Period',
  thresholdsSection: 'Umbrales 2026/27 DWP / HMRC editables',
  thresholdsToggleShow: 'Editar umbrales 2026/27',
  thresholdsToggleHide: 'Ocultar umbrales',
  resetThresholds: 'Restablecer valores',
  workAllowanceHousingLabel: 'Work Allowance (con vivienda, £)',
  workAllowanceNoHousingLabel: 'Work Allowance (sin vivienda, £)',
  taperRateLabel: 'Tasa Taper UC (%)',
  aetSingleLabel: 'AET Individual (£/mes bruto)',
  aetCoupleLabel: 'AET Pareja (£/mes bruto)',
  surplusThresholdLabel: 'Margen Surplus Earnings (£)',
  notesLabel: 'Notas de planificación (solo en tu navegador)',
  notesPlaceholder: 'Nota opcional para tu hoja A4 (p. ej. días de guardería, turnos)...',
  kpiMaxUcAward: 'UC Máximo (Max Award)',
  kpiWorkAllowance: 'Work Allowance',
  kpiWorkAllowanceEligible: 'Con derecho (hijos o LCW/LCWRA)',
  kpiWorkAllowanceNone: 'Sin derecho (taper 55% desde £1)',
  kpiTaperDeduction: 'Recorte 55% Taper',
  kpiEstimatedUc: 'Pago UC Mensual Estimado',
  kpiEmtr: 'Tasa Marginal Real (EMTR)',
  kpiNetPerExtraHour: 'Ganancia Neta / Hora Extra',
  kpiTargetDisposable: 'Renta Disponible Objetivo',
  kpiPensionUcSaved: 'UC Recuperado vía Pensión',
  comparatorTitle: 'Comparador: Situación Actual vs. Subir Horas / Sueldo',
  comparatorSubtitle: 'Desglose lado a lado de salario bruto, Tax/NI, pensión, pago de Universal Credit y coste neto de guardería.',
  colMetric: 'Concepto Mensual',
  colCurrent: 'Actual',
  colTarget: 'Objetivo',
  colDifference: 'Diferencia Neta',
  rowWeeklyHours: 'Horas pagadas por semana',
  rowMonthlyGross: 'Salario bruto mensual',
  rowIncomeTaxNi: 'Income Tax + National Insurance',
  rowPension: 'Aportación a pensión',
  rowTakeHome: 'Salario neto (computable UC)',
  rowUcPayment: 'Pago estimado de Universal Credit',
  rowNetChildcare: 'Guardería pagada de tu bolsillo (15%+)',
  rowDisposableTotal: 'Renta disponible final del hogar',
  aetAlertTitle: 'Administrative Earnings Threshold (AET)',
  aetIntensiveLabel: 'Búsqueda intensiva (Intensive)',
  aetLightTouchLabel: 'Seguimiento ligero (Light Touch)',
  twoPaydayCardTitle: 'Simulador de Doble Nómina en un Assessment Period y Surplus Earnings',
  twoPaydaySingleGross: 'Bruto de 1 nómina',
  twoPaydayPeriodGross: 'Bruto acumulado (2 nóminas)',
  twoPaydayUcResult: 'Pago UC en el mes de doble nómina',
  twoPaydayDrop: 'Caída de UC frente a un mes normal',
  surplusTriggeredText: 'Regla Surplus Earnings activada: el exceso sobre (punto £0-UC + £2,500) pasa al siguiente periodo:',
  surplusClearText: 'No se supera el colchón de Surplus Earnings (+£2,500 sobre el punto de UC cero) en este periodo.',
  scotlandNoteTitle: 'Notas de Universal Credit e IRPF en Escocia',
  scotlandNoteBody:
    'Tu cálculo aplica los tramos de Scottish Income Tax (19%/20%/21%/42%/45%/48%). Las familias elegibles en Escocia con menores de 16 años pueden solicitar además el Scottish Child Payment aparte sin reducir UC, y elegir Scottish Choices (pago directo al casero o cobro quincenal de UC).',
  chartTitle: 'Composición del Ingreso y Curva de Tasa Marginal Efectiva',
  chartSubtitle: 'Renta disponible mensual según horas semanales (Salario neto + UC − Guardería neta).',
  chartLegendTakeHome: 'Salario Neto (Take-Home)',
  chartLegendUc: 'Pago Universal Credit',
  chartLegendChildcare: 'Guardería neta de bolsillo',
  chartLegendEmtr: 'Tasa Marginal Efectiva %',
  schematicTitle: 'Esquema del Motor Universal Credit 2026/27 (Taper del 55%)',
  schematicStep1: '1. Maximum UC Award',
  schematicStep2: '2. Work Allowance',
  schematicStep3: '3. Recorte Taper 55%',
  schematicStep4: '4. Renta Neta del Hogar',
  tableTitle: 'Tabla Escalonada por Tramos de Horas Semanales',
  tableSubtitle: 'Evalúa de 0h a 45h/semana con tu tarifa por hora: impacto del taper 55%, EMTR %, ganancia por hora y cruce del umbral AET.',
  tableCols: {
    hours: 'Horas/sem',
    gross: 'Bruto/mes',
    takeHome: 'Neto',
    uc: 'UC Mensual',
    childcareOut: 'Guardería Neta',
    disposable: 'Disponible Hogar',
    emtr: 'EMTR %',
    gainHr: 'Neto/hora',
    aet: 'Estado AET',
  },
  actionsBar: {
    exportCsv: 'Exportar CSV',
    exportJson: 'Exportar JSON',
    importJson: 'Importar JSON',
    copyLink: 'Copiar Enlace',
    copied: 'Enlace Copiado',
    whatsapp: 'Compartir WhatsApp',
    resetAll: 'Restablecer',
  },
  printHeaderTitle: 'UkUcTaperCue — Resumen Universal Credit 2026/27 (Hoja A4)',
  printGeneratedOn: 'Generado localmente en el navegador',
  editorialH2One: 'Cómo funcionan la Work Allowance (£427 / £710) y el 55% Taper Rate con Tax y NI',
  editorialH3One: 'Por qué tu tasa marginal real ronda el 68 %–75 % al subir horas',
  editorialP1:
    'Según las reglas 2026/27 del DWP, Universal Credit recorta 55 peniques por cada £1 de salario neto que supere tu Work Allowance. Los hogares con hijos a cargo o capacidad limitada para el trabajo (LCW/LCWRA) tienen £427/mes si perciben Housing Element o £710/mes sin elemento de vivienda; sin hijos ni LCW/LCWRA, el recorte del 55 % empieza desde la primera libra.',
  editorialP2:
    'Cuando los ingresos anuales superan £12,570 (Personal Allowance y National Insurance), cada £1 bruto extra pierde 20p de Income Tax (19%–21% en Escocia) y 8p de National Insurance, dejando 72p netos. Sobre esos 72p, el 55 % de taper resta 39,6p, dejando 32,4p limpios en el bolsillo (EMTR del 67,6 %).',
  editorialH2Two: 'Horas extra, guardería al 85 %, pensión, AET y trampa de doble nómina',
  editorialH3Two: 'Cómo recuperar UC aportando a pensión y evitar sorpresas cada 4 semanas',
  editorialP3:
    'El 55 % de taper se calcula después de descontar Income Tax, National Insurance y el 100 % de tus aportaciones a pensión. Por ello, cada £100 destinado a pensión dentro de la zona de taper recupera £55 de Universal Credit además del alivio fiscal.',
  editorialP4:
    'Vigila el Administrative Earnings Threshold (AET: £991 individual o £1,597 pareja), que marca el paso de búsqueda intensiva a Light Touch, y el cobro cada 4 semanas o quincenal: cuando entran dos nóminas en un mismo Assessment Period, ambas se suman contra una única Work Allowance y pueden activar Surplus Earnings si superan en más de £2,500 el punto donde UC llega a cero.',
  editorialH2Three: 'Naciones del Reino Unido, tabla escalonada, exportación CSV/JSON e impresión A4',
  editorialP5:
    'Alterna entre Inglaterra/Gales, Escocia (con nota sobre Scottish Child Payment y Scottish Choices) e Irlanda del Norte, exporta tus escenarios a CSV o JSON, guarda automáticamente en localStorage e imprime una hoja resumen A4 limpia sin menús.',
  editorialStepByStepTitle: 'Recorrido Práctico Paso a Paso',
  editorialSteps: [
    'Indica la estructura de tu hogar, nación del Reino Unido (Inglaterra/Gales, Escocia o Irlanda del Norte), hijos elegibles y si percibes LCW/LCWRA o Carer Element para fijar tu Maximum UC Award y Work Allowance (£427, £710 o £0).',
    'Introduce el alquiler elegible o tope LHA mensual y el coste de guardería registrada para aplicar automáticamente el 85 % de Childcare Element y el desembolso neto real.',
    'Compara tus horas semanales actuales frente al objetivo (o salario neto directo), ajusta el porcentaje de aportación a pensión y activa la frecuencia de 4 semanas o quincenal para simular un mes de doble nómina.',
    'Revisa el comparador lado a lado, la tabla escalonada y el gráfico SVG para conocer tu ganancia neta por hora extra, tu EMTR %, el cruce del umbral AET y el posible arrastre de Surplus Earnings (£2,500).',
  ],
  editorialExamplesTitle: 'Ejemplos Prácticos Orientativos (2026/27)',
  editorialExamples: [
    {
      title: 'Ejemplo 1 · Monoparental con 1 hijo y alquiler pasando de 16h a 28h/sem a £12.71/h',
      summary:
        'Al incluir Housing Element, la Work Allowance de £427/mes protege las primeras £427 netas. Subir de 16h a 28h supera el AET individual de £991 hacia Light Touch, mientras Income Tax (20 %), NI (8 %) y el taper del 55 % sitúan la EMTR en torno al 67,6 % (unas £4.12 netas limpias por hora adicional).',
    },
    {
      title: 'Ejemplo 2 · Aportar un 5 %–8 % a pensión laboral dentro del tramo de taper',
      summary:
        'Como el DWP resta el 100 % de las aportaciones a pensión antes del taper del 55 %, cada £100 dirigido a pensión recupera £55 de Universal Credit además del alivio de Income Tax, reduciendo drásticamente el coste neto de ahorrar para jubilación.',
    },
    {
      title: 'Ejemplo 3 · Cobro cada 4 semanas con dos nóminas en un mismo Assessment Period',
      summary:
        'Con 13 pagas de 4 semanas al año frente a 12 Assessment Periods mensuales, un mes recibe dos nóminas juntas contra una sola Work Allowance, recortando el pago de UC y activando Surplus Earnings si el neto excede en más de £2,500 el punto donde UC llega a cero.',
    },
  ],
  faqTitle: 'Preguntas Frecuentes sobre Universal Credit 2026/27',
  faqs: [
    {
      q: '¿Quién tiene derecho a la Work Allowance de £427 o £710?',
      a: 'Hogares con al menos un hijo elegible o con estatus LCW/LCWRA. Es de £427/mes si cobras Housing Element y de £710/mes si no recibes ayuda de alquiler en UC.',
    },
    {
      q: '¿Por qué cobrar cada 4 semanas provoca un mes con £0 de Universal Credit?',
      a: 'Porque hay 13 pagas de 4 semanas al año frente a 12 Assessment Periods mensuales. En el mes en que coinciden dos fechas de pago, el sistema RTI suma ambas nóminas dentro del mismo periodo mensual.',
    },
    {
      q: '¿Cuándo se activa la regla de Surplus Earnings (£2,500)?',
      a: 'Si en un periodo tus ingresos netos superan en más de £2,500 el punto exacto donde tu UC baja a £0, el excedente sobre esos £2,500 se arrastra al siguiente Assessment Period.',
    },
    {
      q: '¿Se envían mis datos a algún servidor externo?',
      a: 'Nunca. Todo el simulador se ejecuta al 100 % en tu navegador sin backend ni llamadas a APIs externas.',
    },
  ],
  relatedToolsTitle: 'Herramientas relacionadas en bastelar.com',
  relatedToolsSubtitle:
    'Explora otras guías y simuladores prácticos de Reino Unido dentro del catálogo de bastelar.com.',
  openToolLabel: 'Abrir guía',
  aboutTitle: 'Sobre nosotros y metodología (bastelar.com)',
  aboutP1:
    'bastelar.com es un catálogo editorial independiente de guías prácticas, simuladores y esquemas de decisión sobre finanzas personales, presupuesto familiar y trámites cotidianos ejecutados directamente en el navegador.',
  aboutP2:
    'Cada guía del bloque de Reino Unido se revisa frente a los parámetros publicados por DWP (Universal Credit, Work Allowance, AET y Surplus Earnings) y HMRC/Revenue Scotland, permitiendo editar cada umbral para auditar los resultados con transparencia.',
  aboutMethodNote:
    'Nota metodológica: UkUcTaperCue tiene carácter estrictamente orientativo y educativo, se ejecuta al 100 % en local en tu navegador y no constituye asesoramiento oficial, fiscal ni jurídico vinculante.',
  legalNoticeTitle: 'Aviso Legal',
  legalNoticeBody:
    'Titularidad editorial de Bastelar Digital (bastelar.com). Contacto oficial del responsable: contacto@bastelar.com. Los contenidos y simulaciones son meramente orientativos y no sustituyen resoluciones oficiales del DWP o HMRC.',
  privacyTitle: 'Política de Privacidad (Ejecución 100 % local)',
  privacyBody:
    'Esta aplicación procesa todos los escenarios localmente en tu navegador sin subir datos salariales ni familiares a servidores propios. No hay anuncios activos, ni cookies publicitarias de terceros, ni scripts de seguimiento.',
  privacyPolicyLinkLabel: 'Política de Privacidad completa',
  cookiesTitle: 'Política de Cookies y Almacenamiento Local',
  cookiesBody:
    'UkUcTaperCue no instala cookies publicitarias ni analíticas de terceros. Únicamente emplea localStorage estrictamente técnico en tu dispositivo para conservar tu idioma y tus escenarios de prueba; puedes borrarlo en cualquier momento con Restablecer o desde tu navegador.',
  contactTitle: 'Contacto y derechos de privacidad',
  contactBody:
    'Para soporte técnico, sugerencias editoriales o ejercicio de derechos de privacidad, escribe a contacto@bastelar.com.',
  hubLinkLabel: 'Catálogo bastelar.com',
  bannerText:
    'Solo empleamos almacenamiento local técnico para tus preferencias. Si en el futuro se activara analítica opcional, podrás aceptarla o rechazarla aquí.',
  bannerAccept: 'Aceptar',
  bannerDecline: 'Solo técnico',
  disclaimerTitle: 'Aviso Transparente Educativo y de Privacidad',
  disclaimerText: EN_BASE.disclaimerText,
};

const EXTRA_OVERRIDES: Partial<Record<SupportedLang, Partial<TranslationPack>>> = {
  fr: {
    navSimulator: 'Simulateur',
    navComparator: 'Heures & Retraite',
    navTable: 'Tableau Horaire',
    navGuide: 'Guide 2026/27',
    navFaq: 'FAQ',
    printA4: 'Imprimer A4',
    heroTitle: 'Simulateur Universal Credit 2026/27 (Taper 55 %, Work Allowance £427/£710)',
    heroSubtitle:
      'Calculez votre paiement Universal Credit, taux marginal effectif, heures supplémentaires, déduction retraite (pension), seuil AET et double paie sur une période d’évaluation.',
    privacyLine: '100 % local dans votre navigateur · Aucun serveur · N’entrez jamais NINO, UTR ou RIB.',
    presetHeading: 'Scénarios Rapides',
    kpiMaxUcAward: 'UC Maximum',
    kpiWorkAllowance: 'Work Allowance',
    kpiTaperDeduction: 'Déduction Taper 55 %',
    kpiEstimatedUc: 'Paiement UC Estimé',
    kpiEmtr: 'Taux Marginal Effectif',
    kpiNetPerExtraHour: 'Gain Net / Heure Supp.',
    kpiTargetDisposable: 'Revenu Disponible Cible',
    kpiPensionUcSaved: 'UC Récupéré via Retraite',
    comparatorTitle: 'Comparateur : Situation Actuelle vs. Objectif d’Heures',
    actionsBar: {
      exportCsv: 'Exporter CSV',
      exportJson: 'Exporter JSON',
      importJson: 'Importer JSON',
      copyLink: 'Copier le Lien',
      copied: 'Lien Copié',
      whatsapp: 'Partager WhatsApp',
      resetAll: 'Réinitialiser',
    },
  },
  de: {
    navSimulator: 'Simulator',
    navComparator: 'Stunden & Rente',
    navTable: 'Stundentabelle',
    navGuide: 'Leitfaden 2026/27',
    navFaq: 'FAQ',
    backToHubLabel: '← Zur Übersicht · bastelar.com',
    printA4: 'A4 Drucken',
    heroTitle: 'Universal Credit 2026/27 Simulator (55 % Taper Rate & Work Allowance)',
    heroSubtitle:
      'Deterministischer DWP/HMRC-Simulator und Leitfaden für effektiven Grenzsteuersatz, Überstunden, Rentenbeiträge, AET-Schwellen (£991/£1.597) und Doppelzahlung im Assessment Period.',
    relatedToolsTitle: 'Ähnliche Tools auf bastelar.com',
    openToolLabel: 'Leitfaden öffnen',
    privacyLine: '100 % lokal im Browser · Kein Server · Geben Sie niemals NINO, UTR oder Bankdaten ein.',
    presetHeading: 'Schnell-Szenarien',
    kpiMaxUcAward: 'Maximaler UC-Anspruch',
    kpiWorkAllowance: 'Work Allowance',
    kpiTaperDeduction: '55 % Taper-Abzug',
    kpiEstimatedUc: 'Geschätztes UC / Monat',
    kpiEmtr: 'Effektiver Grenzsteuersatz',
    kpiNetPerExtraHour: 'Nettogewinn / Extrastunde',
    kpiTargetDisposable: 'Verfügbares Einkommen',
    kpiPensionUcSaved: 'UC-Ersparnis durch Rente',
    comparatorTitle: 'Vergleich: Aktuelle vs. Ziel-Wochenstunden',
    actionsBar: {
      exportCsv: 'CSV Export',
      exportJson: 'JSON Export',
      importJson: 'JSON Import',
      copyLink: 'Link kopieren',
      copied: 'Kopiert',
      whatsapp: 'WhatsApp',
      resetAll: 'Zurücksetzen',
    },
  },
  pt: {
    navSimulator: 'Simulador',
    navComparator: 'Horas & Pensão',
    navTable: 'Tabela de Horas',
    navGuide: 'Guia 2026/27',
    navFaq: 'FAQ',
    printA4: 'Imprimir A4',
    heroTitle: 'Simulador Universal Credit 2026/27 (Taper 55%, Work Allowance £427/£710)',
    heroSubtitle:
      'Simulador e guia prático DWP/HMRC para comparar horas semanais, taxa marginal efetiva, pensão, limiar AET e dois salários no mesmo Assessment Period.',
    privacyLine: '100% no navegador · Sem servidor · Nunca insira NINO, UTR, nomes reais ou dados bancários.',
    presetHeading: 'Cenários Rápidos',
    kpiMaxUcAward: 'UC Máximo',
    kpiWorkAllowance: 'Work Allowance',
    kpiTaperDeduction: 'Corte Taper 55%',
    kpiEstimatedUc: 'Pagamento UC Mensal',
    kpiEmtr: 'Taxa Marginal Efetiva',
    kpiNetPerExtraHour: 'Ganho Líquido / Hora Extra',
    kpiTargetDisposable: 'Renda Disponível Alvo',
    kpiPensionUcSaved: 'UC Recuperado via Pensão',
    comparatorTitle: 'Comparador: Horas Atuais vs. Horas Alvo',
    actionsBar: {
      exportCsv: 'Exportar CSV',
      exportJson: 'Exportar JSON',
      importJson: 'Importar JSON',
      copyLink: 'Copiar Link',
      copied: 'Link Copiado',
      whatsapp: 'WhatsApp',
      resetAll: 'Restaurar',
    },
  },
  ar: {
    navSimulator: 'المحاكي',
    navComparator: 'الساعات والتقاعد',
    navTable: 'جدول الساعات',
    navGuide: 'دليل 2026/27',
    navFaq: 'الأسئلة',
    printA4: 'طباعة A4',
    heroTitle: 'محاكي Universal Credit 2026/27 (نسبة الاستقطاع 55% وبدل العمل)',
    heroSubtitle:
      'محاكي ودليل عملي لقواعد DWP وHMRC لمقارنة زيادة ساعات العمل، ومعدل الضريبة الهامشي الفعلي، وتأثير التقاعد، وحد AET، واستلام راتبين في فترة تقييم واحدة.',
    privacyLine: 'يعمل 100% محلياً في متصفحك · بدون خادم · لا تدخل أبداً رقم NINO أو البيانات البنكية.',
    presetHeading: 'سيناريوهات جاهزة',
    kpiMaxUcAward: 'الحد الأقصى لـ UC',
    kpiWorkAllowance: 'بدل العمل (Work Allowance)',
    kpiTaperDeduction: 'استقطاع 55%',
    kpiEstimatedUc: 'دفعة UC الشهرية المقدرة',
    kpiEmtr: 'المعدل الهامشي الفعلي',
    kpiNetPerExtraHour: 'صافي الربح / ساعة إضافية',
    kpiTargetDisposable: 'صافي الدخل المتاح',
    kpiPensionUcSaved: 'UC المسترد عبر التقاعد',
    comparatorTitle: 'مقارنة الوضع الحالي مقابل الساعات المستهدفة',
    actionsBar: {
      exportCsv: 'تصدير CSV',
      exportJson: 'تصدير JSON',
      importJson: 'استيراد JSON',
      copyLink: 'نسخ الرابط',
      copied: 'تم النسخ',
      whatsapp: 'مشاركة واتساب',
      resetAll: 'إعادة ضبط',
    },
  },
  hi: {
    navSimulator: 'सिमुलेटर',
    navComparator: 'घंटे और पेंशन',
    navTable: 'घंटे तालिका',
    navGuide: '2026/27 गाइड',
    navFaq: 'FAQ',
    printA4: 'A4 प्रिंट',
    heroTitle: 'Universal Credit 2026/27 सिमुलेटर (55% टेपर और Work Allowance)',
    heroSubtitle:
      'अतिरिक्त कार्य घंटों, प्रभावी सीमांत कर दर, पेंशन बचत, AET सीमा और एक ही Assessment Period में दो वेतन की तुलना के लिए 100% ब्राउज़र सिमुलेटर और गाइड।',
    privacyLine: '100% ब्राउज़र में स्थानीय · कोई सर्वर नहीं · कभी भी NINO, UTR या बैंक विवरण दर्ज न करें।',
    presetHeading: 'त्वरित परिदृश्य',
    kpiMaxUcAward: 'अधिकतम UC',
    kpiWorkAllowance: 'Work Allowance',
    kpiTaperDeduction: '55% टेपर कटौती',
    kpiEstimatedUc: 'अनुमानित मासिक UC',
    kpiEmtr: 'प्रभावी सीमांत दर',
    kpiNetPerExtraHour: 'अतिरिक्त घंटे का शुद्ध लाभ',
    kpiTargetDisposable: 'लक्ष्य शुद्ध आय',
    kpiPensionUcSaved: 'पेंशन से बचाया गया UC',
    comparatorTitle: 'वर्तमान बनाम लक्ष्य साप्ताहिक घंटे तुलना',
    actionsBar: {
      exportCsv: 'CSV निर्यात',
      exportJson: 'JSON निर्यात',
      importJson: 'JSON आयात',
      copyLink: 'लिंक कॉपी करें',
      copied: 'कॉपी हो गया',
      whatsapp: 'WhatsApp',
      resetAll: 'रीसेट',
    },
  },
  ru: {
    navSimulator: 'Симулятор',
    navComparator: 'Часы и Пенсия',
    navTable: 'Таблица часов',
    navGuide: 'Гайд 2026/27',
    navFaq: 'FAQ',
    printA4: 'Печать A4',
    heroTitle: 'Симулятор Universal Credit 2026/27 (Taper 55% и Work Allowance)',
    heroSubtitle:
      'Точный расчёт DWP/HMRC для сравнения часов работы, эффективной предельной ставки, пенсионного вычета, порога AET и двух зарплат за один Assessment Period.',
    privacyLine: '100% локально в браузере · Без сервера · Не вводите NINO, UTR или банковские данные.',
    presetHeading: 'Быстрые сценарии',
    kpiMaxUcAward: 'Максимум UC',
    kpiWorkAllowance: 'Work Allowance',
    kpiTaperDeduction: 'Вычет Taper 55%',
    kpiEstimatedUc: 'Расчётный UC / мес',
    kpiEmtr: 'Предельная ставка EMTR',
    kpiNetPerExtraHour: 'Чистый доход / доп. час',
    kpiTargetDisposable: 'Располагаемый доход',
    kpiPensionUcSaved: 'Возврат UC через пенсию',
    comparatorTitle: 'Сравнение: текущие vs. целевые часы',
    actionsBar: {
      exportCsv: 'Экспорт CSV',
      exportJson: 'Экспорт JSON',
      importJson: 'Импорт JSON',
      copyLink: 'Копировать ссылку',
      copied: 'Скопировано',
      whatsapp: 'WhatsApp',
      resetAll: 'Сбросить',
    },
  },
  zh: {
    navSimulator: '模拟器',
    navComparator: '工时与养老金',
    navTable: '工时阶梯表',
    navGuide: '2026/27 指南',
    navFaq: '常见问题',
    printA4: '打印 A4 摘要',
    heroTitle: '英国 Universal Credit 2026/27 模拟器（55% 递减率与工作免税额）',
    heroSubtitle:
      '纯浏览器本地计算 DWP/HMRC 规则：对比增加工时、实际边际税率、养老金抵扣 UC、AET 门槛及单月双发薪评估期冲击。',
    privacyLine: '100% 浏览器本地运行 · 无服务器 · 切勿输入 NINO、UTR 或银行账号。',
    presetHeading: '快速场景',
    kpiMaxUcAward: '最高 UC 额度',
    kpiWorkAllowance: '工作免减额',
    kpiTaperDeduction: '55% 递减扣除',
    kpiEstimatedUc: '预计每月 UC',
    kpiEmtr: '实际边际税率',
    kpiNetPerExtraHour: '每加1小时净收益',
    kpiTargetDisposable: '目标净可支配收入',
    kpiPensionUcSaved: '养老金挽回 UC',
    comparatorTitle: '当前工时 vs. 目标工时对比',
    actionsBar: {
      exportCsv: '导出 CSV',
      exportJson: '导出 JSON',
      importJson: '导入 JSON',
      copyLink: '复制分享链接',
      copied: '已复制',
      whatsapp: 'WhatsApp 分享',
      resetAll: '恢复默认',
    },
  },
  ja: {
    navSimulator: 'シミュレーター',
    navComparator: '労働時間・年金',
    navTable: '時間別一覧表',
    navGuide: '2026/27 ガイド',
    navFaq: 'FAQ',
    printA4: 'A4印刷',
    heroTitle: 'Universal Credit 2026/27 シミュレーター（55% 減額率・Work Allowance）',
    heroSubtitle:
      '英国 DWP/HMRC 準拠の完全ブラウザ完結計算ツール。残業・時給増加の実効限界税率、年金拠出による UC 回復、AET 基準、4週払い2回支給月を即座に比較します。',
    privacyLine: '100% ブラウザ内完結 · サーバー送信なし · NINO・UTR・口座情報は絶対に入力しないでください。',
    presetHeading: 'プリセットシナリオ',
    kpiMaxUcAward: '最大 UC 支給額',
    kpiWorkAllowance: 'Work Allowance',
    kpiTaperDeduction: '55% Taper 減額',
    kpiEstimatedUc: '月間 UC 推計額',
    kpiEmtr: '実効限界税率',
    kpiNetPerExtraHour: '追加1時間の手取り増',
    kpiTargetDisposable: '目標可処分所得',
    kpiPensionUcSaved: '年金による UC 回復額',
    comparatorTitle: '現状 vs 目標労働時間の比較',
    actionsBar: {
      exportCsv: 'CSV 出力',
      exportJson: 'JSON 出力',
      importJson: 'JSON 読込',
      copyLink: '共有リンク',
      copied: 'コピー完了',
      whatsapp: 'WhatsApp 共有',
      resetAll: '初期値に戻す',
    },
  },
};

export function getTranslations(lang: SupportedLang): TranslationPack {
  if (lang === 'en') return EN_BASE;
  if (lang === 'es') return ES_PACK;
  const override = EXTRA_OVERRIDES[lang];
  if (!override) return EN_BASE;
  return {
    ...EN_BASE,
    ...override,
    actionsBar: {
      ...EN_BASE.actionsBar,
      ...(override.actionsBar || {}),
    },
  };
}

export function detectInitialLang(): SupportedLang {
  if (typeof window === 'undefined') return 'en';
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang')?.toLowerCase() as SupportedLang | undefined;
  if (urlLang && LANG_OPTIONS.some((o) => o.code === urlLang)) {
    return urlLang;
  }
  const saved = window.localStorage.getItem('ukuctapercue_lang_v1') as SupportedLang | null;
  if (saved && LANG_OPTIONS.some((o) => o.code === saved)) {
    return saved;
  }
  const nav = (window.navigator.language || 'en').slice(0, 2).toLowerCase() as SupportedLang;
  if (LANG_OPTIONS.some((o) => o.code === nav)) {
    return nav;
  }
  return 'en';
}

export function getCanonicalUrlForLang(): string {
  return CANONICAL_URL;
}

export function syncSeoHeadAndJsonLd(lang: SupportedLang, copy: TranslationPack): void {
  if (typeof document === 'undefined') return;
  const meta = LANG_OPTIONS.find((l) => l.code === lang) || LANG_OPTIONS[0];
  document.documentElement.lang = meta.htmlLang;
  document.documentElement.dir = meta.dir;

  const canonicalUrl = CANONICAL_URL;
  document.title = copy.seoTitle;

  const updateMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', content);
  };
  updateMeta('meta[name="description"]', copy.seoDescription);
  updateMeta('meta[property="og:title"]', copy.seoTitle);
  updateMeta('meta[property="og:description"]', copy.seoDescription);
  updateMeta('meta[property="og:url"]', canonicalUrl);
  updateMeta('meta[name="twitter:title"]', copy.seoTitle);
  updateMeta('meta[name="twitter:description"]', copy.seoDescription);

  const canonicalLink = document.querySelector('link[rel="canonical"]');
  if (canonicalLink) {
    canonicalLink.setAttribute('href', canonicalUrl);
  }

  const alternateLinks = document.querySelectorAll('link[rel="alternate"][hreflang]');
  alternateLinks.forEach((link) => {
    link.setAttribute('href', canonicalUrl);
  });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': canonicalUrl,
        url: canonicalUrl,
        mainEntityOfPage: canonicalUrl,
        name: 'UkUcTaperCue',
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'All',
        inLanguage: meta.htmlLang,
        description: copy.seoDescription,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'GBP',
        },
      },
      {
        '@type': 'HowTo',
        name: copy.heroTitle,
        description: copy.heroSubtitle,
        step: [
          {
            '@type': 'HowToStep',
            name: copy.householdSection,
            text: copy.editorialP1,
          },
          {
            '@type': 'HowToStep',
            name: copy.earningsAndHoursSection,
            text: copy.editorialP2,
          },
          {
            '@type': 'HowToStep',
            name: copy.twoPaydayCardTitle,
            text: copy.editorialP4,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: copy.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      },
    ],
  };

  let scriptEl = document.getElementById('ukuc-jsonld') as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = 'ukuc-jsonld';
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(jsonLd);
}
