import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  Download,
  FileSpreadsheet,
  HelpCircle,
  Info,
  Printer,
  RotateCcw,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
  Upload,
} from 'lucide-react';
import {ConditionalPrivacyBanner} from './components/ConditionalPrivacyBanner';
import {PrintSummarySheet} from './components/PrintSummarySheet';
import {UcCompositionChart} from './components/UcCompositionChart';
import {UkUcTaperCueSvg} from './components/UkUcTaperCueSvg';
import {
  CANONICAL_URL,
  CONTACT_EMAIL,
  HUB_HOME_URL,
  PRIVACY_POLICY_URL,
  RELATED_TOOLS,
} from './config/seo';
import {useSeo} from './hooks/useSeo';
import {
  LANG_OPTIONS,
  SupportedLang,
  detectInitialLang,
  getTranslations,
} from './utils/i18n';
import {
  DEFAULT_INPUTS,
  DEFAULT_THRESHOLDS_2026,
  HouseholdType,
  PROGRAMMATIC_PRESETS,
  PayFrequency,
  ScenarioPresetId,
  UcSimulatorInputs,
  UkNation,
  computeComparisonSummary,
  computeSteppedHoursTable,
  decodeStateFromHash,
  encodeStateToHash,
  formatGbp,
} from './utils/ucTaperEngine';

const STORAGE_KEY = 'ukuctapercue_state_v1';
const LANG_STORAGE_KEY = 'ukuctapercue_lang_v1';

function loadInitialInputs(): {
  inputs: UcSimulatorInputs;
  activePreset: ScenarioPresetId | null;
} {
  if (typeof window !== 'undefined') {
    const hash = window.location.hash || '';
    if (hash.startsWith('#uc=')) {
      const decoded = decodeStateFromHash(hash.slice(4));
      if (decoded) {
        return {inputs: decoded, activePreset: null};
      }
    }
    if (hash.startsWith('#scenario=')) {
      const presetKey = hash.slice(10) as ScenarioPresetId;
      if (presetKey in PROGRAMMATIC_PRESETS) {
        return {
          inputs: {...PROGRAMMATIC_PRESETS[presetKey]},
          activePreset: presetKey,
        };
      }
    }
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<UcSimulatorInputs>;
        return {
          inputs: {
            ...DEFAULT_INPUTS,
            ...parsed,
            thresholds: {
              ...DEFAULT_THRESHOLDS_2026,
              ...(parsed.thresholds || {}),
            },
          },
          activePreset: null,
        };
      }
    } catch {
      // Ignore malformed local storage
    }
  }
  return {inputs: {...DEFAULT_INPUTS}, activePreset: 'single_parent_rent'};
}

export default function App() {
  const [lang, setLang] = useState<SupportedLang>(() => detectInitialLang());
  const initialData = useMemo(() => loadInitialInputs(), []);
  const [inputs, setInputs] = useState<UcSimulatorInputs>(initialData.inputs);
  const [activePreset, setActivePreset] = useState<ScenarioPresetId | null>(
    initialData.activePreset
  );
  const [showThresholds, setShowThresholds] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const copy = useMemo(() => getTranslations(lang), [lang]);

  // Sync SEO meta tags, clean canonical, dir="rtl|ltr", and dynamic JSON-LD
  useSeo(lang, copy);

  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage failures
    }
  }, [lang]);

  // Auto-save inputs to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(inputs));
    } catch {
      // Ignore quota errors
    }
  }, [inputs]);

  // Listen to hashchange for #scenario=... and #uc=...
  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash || '';
      if (hash.startsWith('#uc=')) {
        const decoded = decodeStateFromHash(hash.slice(4));
        if (decoded) {
          setInputs(decoded);
          setActivePreset(null);
        }
      } else if (hash.startsWith('#scenario=')) {
        const presetKey = hash.slice(10) as ScenarioPresetId;
        if (presetKey in PROGRAMMATIC_PRESETS) {
          setInputs({...PROGRAMMATIC_PRESETS[presetKey]});
          setActivePreset(presetKey);
        }
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const summary = useMemo(() => computeComparisonSummary(inputs), [inputs]);
  const steppedRows = useMemo(() => computeSteppedHoursTable(inputs), [inputs]);

  const handleLanguageChange = (nextLang: SupportedLang) => {
    setLang(nextLang);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.delete('lang');
        window.history.replaceState(null, '', url.toString());
      }
    }
  };

  const applyPreset = (presetId: ScenarioPresetId) => {
    setInputs({...PROGRAMMATIC_PRESETS[presetId]});
    setActivePreset(presetId);
    setImportError(null);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#scenario=${presetId}`);
    }
  };

  const updateField = <K extends keyof UcSimulatorInputs>(
    field: K,
    value: UcSimulatorInputs[K]
  ) => {
    setActivePreset(null);
    setInputs((prev) => ({...prev, [field]: value}));
  };

  const updateThreshold = <K extends keyof UcSimulatorInputs['thresholds']>(
    field: K,
    value: number
  ) => {
    setActivePreset(null);
    setInputs((prev) => ({
      ...prev,
      thresholds: {
        ...prev.thresholds,
        [field]: Number.isFinite(value) ? value : 0,
      },
    }));
  };

  const shareUrl = useMemo(() => {
    const encoded = encodeStateToHash(inputs);
    if (typeof window !== 'undefined') {
      return `${window.location.origin}${window.location.pathname}#uc=${encoded}`;
    }
    return `${CANONICAL_URL}#uc=${encoded}`;
  }, [inputs]);

  const whatsappHref = useMemo(() => {
    const text = [
      `UkUcTaperCue (2026/27 UC Simulation)`,
      `${copy.colCurrent}: ${formatGbp(summary.current.totalNetHouseholdDisposableIncome)}/mo (UC ${formatGbp(summary.current.finalMonthlyUcPayment)})`,
      `${copy.colTarget}: ${formatGbp(summary.target.totalNetHouseholdDisposableIncome)}/mo (UC ${formatGbp(summary.target.finalMonthlyUcPayment)})`,
      `EMTR: ${summary.target.marginalEffectiveTaxRatePct.toFixed(1)}% · ${copy.kpiNetPerExtraHour}: ${formatGbp(summary.incrementalNetGainPerExtraHour)}/hr`,
      shareUrl,
    ].join('\n');
    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  }, [copy, summary, shareUrl]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // Fallback: update URL hash directly
      window.history.replaceState(null, '', `#uc=${encodeStateToHash(inputs)}`);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    }
  };

  const handleExportCsv = () => {
    const lines: string[] = [
      'Section,Label,Current,Target,Change',
      `Comparison,${copy.rowMonthlyGross},${summary.current.monthlyGrossEarnings.toFixed(2)},${summary.target.monthlyGrossEarnings.toFixed(2)},${summary.deltaGrossMonthly.toFixed(2)}`,
      `Comparison,${copy.rowTakeHome},${summary.current.netTakeHomePay.toFixed(2)},${summary.target.netTakeHomePay.toFixed(2)},${summary.deltaNetTakeHome.toFixed(2)}`,
      `Comparison,${copy.rowUcPayment},${summary.current.finalMonthlyUcPayment.toFixed(2)},${summary.target.finalMonthlyUcPayment.toFixed(2)},${summary.deltaUcPayment.toFixed(2)}`,
      `Comparison,${copy.rowNetChildcare},${summary.current.netChildcareOutOfPocket.toFixed(2)},${summary.target.netChildcareOutOfPocket.toFixed(2)},${summary.deltaChildcareOutOfPocket.toFixed(2)}`,
      `Comparison,${copy.rowDisposableTotal},${summary.current.totalNetHouseholdDisposableIncome.toFixed(2)},${summary.target.totalNetHouseholdDisposableIncome.toFixed(2)},${summary.deltaDisposableIncome.toFixed(2)}`,
      '',
      'Weekly Hours,Monthly Gross (£),Take-Home Pay (£),Monthly UC (£),Net Childcare (£),Household Disposable (£),EMTR (%),Net Gain/Hr (£),AET Status',
      ...steppedRows.map(
        (r) =>
          `${r.weeklyHours},${r.monthlyGross.toFixed(2)},${r.netTakeHome.toFixed(2)},${r.ucPayment.toFixed(2)},${r.netChildcareOutOfPocket.toFixed(2)},${r.totalDisposableIncome.toFixed(2)},${r.effectiveMarginalRatePct.toFixed(1)},${r.netGainPerExtraHour.toFixed(2)},${r.aetStatus}`
      ),
    ];
    const blob = new Blob(['\uFEFF' + lines.join('\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ukuctapercue-2026-27.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleExportJson = () => {
    const payload = {
      app: 'UkUcTaperCue',
      version: '9.2',
      exportedAt: new Date().toISOString(),
      inputs,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ukuctapercue-scenario.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const candidate = parsed?.inputs ?? parsed;
        if (!candidate || typeof candidate !== 'object') {
          throw new Error('Invalid JSON structure');
        }
        setInputs({
          ...DEFAULT_INPUTS,
          ...candidate,
          thresholds: {
            ...DEFAULT_THRESHOLDS_2026,
            ...(candidate.thresholds || {}),
          },
        });
        setActivePreset(null);
        setImportError(null);
      } catch {
        setImportError('Invalid JSON scenario file. Please export a valid UkUcTaperCue JSON file.');
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const handleResetAll = () => {
    setInputs({...DEFAULT_INPUTS});
    setActivePreset('single_parent_rent');
    setImportError(null);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', '#scenario=single_parent_rent');
    }
  };

  const formatSignedGbp = (val: number) => {
    const prefix = val > 0.005 ? '+' : '';
    return `${prefix}${formatGbp(val)}`;
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* Top Bar: 3 zones, single row, no decorative badges or status tickers */}
      <header className="no-print bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-6">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <a
              href={HUB_HOME_URL}
              className="text-xs font-semibold text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {copy.backToHubLabel}
            </a>
            <span className="text-slate-300 hidden sm:inline" aria-hidden="true">
              /
            </span>
            <a
              href="#simulator"
              className="hidden sm:inline font-display text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
            >
              UkUcTaperCue
            </a>
          </div>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#simulator"
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.navSimulator}
            </a>
            <a
              href="#comparator"
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.navComparator}
            </a>
            <a
              href="#table"
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.navTable}
            </a>
            <a
              href="#guide"
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.navGuide}
            </a>
            <a
              href="#faq"
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.navFaq}
            </a>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <div
              className="inline-flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200"
              role="group"
              aria-label="Quick language switch"
            >
              <button
                type="button"
                onClick={() => handleLanguageChange('en')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  lang === 'en'
                    ? 'bg-white text-[#1E40AF] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                EN-GB
              </button>
              <button
                type="button"
                onClick={() => handleLanguageChange('es')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  lang === 'es'
                    ? 'bg-white text-[#1E40AF] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                ES
              </button>
            </div>

            <label className="sr-only" htmlFor="lang-select">
              Language
            </label>
            <select
              id="lang-select"
              value={lang}
              onChange={(e) =>
                handleLanguageChange(e.target.value as SupportedLang)
              }
              className="h-8 px-2 text-xs font-medium bg-white border border-slate-300 rounded-lg text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#1E40AF] whitespace-nowrap shrink-0"
            >
              {LANG_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.shortLabel} · {opt.nativeName}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#1E40AF] hover:bg-blue-900 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.printA4}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace (hidden during print in favour of dedicated A4 PrintSummarySheet) */}
      <main className="no-print max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Hero Title & Privacy Line */}
        <section id="simulator" className="space-y-4">
          <div className="max-w-4xl">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight text-balance">
              {copy.heroTitle}
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
              {copy.heroSubtitle}
            </p>
            <p className="mt-2 flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck
                className="w-4 h-4 text-[#059669] shrink-0"
                aria-hidden="true"
              />
              <span>{copy.privacyLine}</span>
            </p>
          </div>

          {/* Programmatic Scenario Presets */}
          <div className="pt-2">
            <div className="text-xs font-semibold text-slate-500 mb-2">
              {copy.presetHeading}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {(
                [
                  'single_parent_rent',
                  'couple_16_vs_30h',
                  'nlw_hours_impact',
                  'scotland_child_note',
                ] as ScenarioPresetId[]
              ).map((presetId) => {
                const isActive = activePreset === presetId;
                return (
                  <button
                    key={presetId}
                    type="button"
                    onClick={() => applyPreset(presetId)}
                    className={`text-left p-3.5 rounded-xl border transition-colors ${
                      isActive
                        ? 'bg-blue-50/70 border-[#1E40AF] text-slate-900'
                        : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                    }`}
                  >
                    <div
                      className={`text-xs font-bold ${
                        isActive ? 'text-[#1E40AF]' : 'text-slate-900'
                      }`}
                    >
                      {copy.presets[presetId].title}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      {copy.presets[presetId].subtitle}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Primary KPI Strip (8 key metrics in tabular-nums) */}
        <section aria-label="Key Universal Credit Metrics">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="text-xs font-medium text-slate-500">
                {copy.kpiMaxUcAward}
              </div>
              <div className="mt-1.5 text-2xl font-bold text-slate-900 font-mono-tabular">
                {formatGbp(summary.target.maximumUcAward)}
              </div>
              <div className="mt-1 text-xs text-slate-500 font-mono-tabular">
                Std {formatGbp(summary.target.standardAllowance)} + Rent {formatGbp(summary.target.housingElement)}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="text-xs font-medium text-slate-500">
                {copy.kpiWorkAllowance}
              </div>
              <div className="mt-1.5 text-2xl font-bold text-slate-900 font-mono-tabular">
                {formatGbp(summary.target.applicableWorkAllowance)}
              </div>
              <div className="mt-1 text-xs text-slate-500">
                {summary.target.eligibleForWorkAllowance
                  ? copy.kpiWorkAllowanceEligible
                  : copy.kpiWorkAllowanceNone}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="text-xs font-medium text-slate-500">
                {copy.kpiTaperDeduction}
              </div>
              <div className="mt-1.5 text-2xl font-bold text-[#D97706] font-mono-tabular">
                −{formatGbp(summary.target.ucTaperDeduction)}
              </div>
              <div className="mt-1 text-xs text-slate-500 font-mono-tabular">
                {inputs.thresholds.taperRatePct}% × {formatGbp(summary.target.excessEarningsOverAllowance)}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="text-xs font-medium text-slate-500">
                {copy.kpiEstimatedUc}
              </div>
              <div className="mt-1.5 text-2xl font-bold text-[#1E40AF] font-mono-tabular">
                {formatGbp(summary.target.finalMonthlyUcPayment)}
              </div>
              <div className="mt-1 text-xs text-slate-500 font-mono-tabular">
                £0 UC at {formatGbp(summary.target.zeroUcNetEarningsPoint, 0)} net/mo
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="text-xs font-medium text-slate-500">
                {copy.kpiEmtr}
              </div>
              <div className="mt-1.5 text-2xl font-bold text-[#D97706] font-mono-tabular">
                {summary.target.marginalEffectiveTaxRatePct.toFixed(1)}%
              </div>
              <div className="mt-1 text-xs text-slate-500 font-mono-tabular">
                Step EMTR: {summary.incrementalEffectiveMarginalRatePct.toFixed(1)}%
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="text-xs font-medium text-slate-500">
                {copy.kpiNetPerExtraHour}
              </div>
              <div className="mt-1.5 text-2xl font-bold text-[#059669] font-mono-tabular">
                {formatGbp(summary.incrementalNetGainPerExtraHour)}
              </div>
              <div className="mt-1 text-xs text-slate-500 font-mono-tabular">
                Next hr: {formatGbp(summary.target.marginalNextHourNetGain)} / {formatGbp(inputs.hourlyWage)}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="text-xs font-medium text-slate-500">
                {copy.kpiTargetDisposable}
              </div>
              <div className="mt-1.5 text-2xl font-bold text-[#059669] font-mono-tabular">
                {formatGbp(summary.target.totalNetHouseholdDisposableIncome)}
              </div>
              <div className="mt-1 text-xs text-slate-500 font-mono-tabular">
                vs. {formatGbp(summary.current.totalNetHouseholdDisposableIncome)} ({formatSignedGbp(summary.deltaDisposableIncome)})
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="text-xs font-medium text-slate-500">
                {copy.kpiPensionUcSaved}
              </div>
              <div className="mt-1.5 text-2xl font-bold text-[#059669] font-mono-tabular">
                +{formatGbp(summary.target.pensionUcRecoveryAmount)}
              </div>
              <div className="mt-1 text-xs text-slate-500 font-mono-tabular">
                + Tax saved {formatGbp(summary.target.pensionTaxNiSavingsAmount)}
              </div>
            </div>
          </div>
        </section>

        {/* Main 12-Column Workspace: Inputs (5 cols) + Comparator & Alerts (7 cols) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Inputs Form */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-6">
            {/* Section 1: Household & Nation */}
            <div className="space-y-4">
              <h2 className="text-base font-bold text-slate-900">
                {copy.householdSection}
              </h2>

              <div>
                <label
                  htmlFor="householdType"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  {copy.householdTypeLabel}
                </label>
                <select
                  id="householdType"
                  value={inputs.householdType}
                  onChange={(e) =>
                    updateField('householdType', e.target.value as HouseholdType)
                  }
                  className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                >
                  <option value="single_25_plus">
                    {copy.householdOptions.single_25_plus}
                  </option>
                  <option value="single_under_25">
                    {copy.householdOptions.single_under_25}
                  </option>
                  <option value="couple_25_plus">
                    {copy.householdOptions.couple_25_plus}
                  </option>
                  <option value="couple_under_25">
                    {copy.householdOptions.couple_under_25}
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="ukNation"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  {copy.nationLabel}
                </label>
                <select
                  id="ukNation"
                  value={inputs.nation}
                  onChange={(e) =>
                    updateField('nation', e.target.value as UkNation)
                  }
                  className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                >
                  <option value="england_wales">
                    {copy.nationOptions.england_wales}
                  </option>
                  <option value="scotland">{copy.nationOptions.scotland}</option>
                  <option value="northern_ireland">
                    {copy.nationOptions.northern_ireland}
                  </option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
                <div>
                  <label
                    htmlFor="eligibleChildren"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    {copy.childrenLabel}
                  </label>
                  <select
                    id="eligibleChildren"
                    value={inputs.eligibleChildren}
                    onChange={(e) =>
                      updateField('eligibleChildren', Number(e.target.value))
                    }
                    className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF] font-mono-tabular"
                  >
                    {[0, 1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
                <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer pb-2">
                  <input
                    type="checkbox"
                    checked={inputs.applyTwoChildLimit}
                    onChange={(e) =>
                      updateField('applyTwoChildLimit', e.target.checked)
                    }
                    className="w-4 h-4 rounded border-slate-300 text-[#1E40AF] focus:ring-[#1E40AF]"
                  />
                  <span>{copy.twoChildLimitLabel}</span>
                </label>
              </div>

              <div className="space-y-2 pt-1">
                {inputs.eligibleChildren > 0 && (
                  <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={inputs.firstChildPreApril2017}
                      onChange={(e) =>
                        updateField('firstChildPreApril2017', e.target.checked)
                      }
                      className="w-4 h-4 rounded border-slate-300 text-[#1E40AF] focus:ring-[#1E40AF]"
                    />
                    <span>{copy.firstChildPre2017Label}</span>
                  </label>
                )}

                <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inputs.hasLcwra}
                    onChange={(e) => updateField('hasLcwra', e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-[#1E40AF] focus:ring-[#1E40AF]"
                  />
                  <span>{copy.lcwraLabel}</span>
                </label>

                <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inputs.hasLcw}
                    onChange={(e) => updateField('hasLcw', e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-[#1E40AF] focus:ring-[#1E40AF]"
                  />
                  <span>{copy.lcwLabel}</span>
                </label>

                <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inputs.hasCarerElement}
                    onChange={(e) =>
                      updateField('hasCarerElement', e.target.checked)
                    }
                    className="w-4 h-4 rounded border-slate-300 text-[#1E40AF] focus:ring-[#1E40AF]"
                  />
                  <span>{copy.carerLabel}</span>
                </label>
              </div>
            </div>

            {/* Section 2: Housing & Childcare */}
            <div className="border-t border-slate-200 pt-5 space-y-4">
              <h2 className="text-base font-bold text-slate-900">
                {copy.housingAndChildcareSection}
              </h2>

              <label className="flex items-center gap-2 text-xs font-medium text-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={inputs.receivesHousingElement}
                  onChange={(e) =>
                    updateField('receivesHousingElement', e.target.checked)
                  }
                  className="w-4 h-4 rounded border-slate-300 text-[#1E40AF] focus:ring-[#1E40AF]"
                />
                <span>{copy.receivesHousingLabel}</span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="monthlyRent"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    {copy.monthlyRentLhaLabel}
                  </label>
                  <input
                    id="monthlyRent"
                    type="number"
                    min={0}
                    step={10}
                    disabled={!inputs.receivesHousingElement}
                    value={inputs.monthlyEligibleRentOrLha}
                    onChange={(e) =>
                      updateField(
                        'monthlyEligibleRentOrLha',
                        Math.max(0, Number(e.target.value))
                      )
                    }
                    className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg font-mono-tabular disabled:bg-slate-100 disabled:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="monthlyChildcare"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    {copy.monthlyChildcareLabel}
                  </label>
                  <input
                    id="monthlyChildcare"
                    type="number"
                    min={0}
                    step={10}
                    disabled={inputs.eligibleChildren === 0}
                    value={inputs.monthlyChildcareCost}
                    onChange={(e) =>
                      updateField(
                        'monthlyChildcareCost',
                        Math.max(0, Number(e.target.value))
                      )
                    }
                    className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg font-mono-tabular disabled:bg-slate-100 disabled:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Hours, Rate, Pension & Two-Payday */}
            <div className="border-t border-slate-200 pt-5 space-y-4">
              <h2 className="text-base font-bold text-slate-900">
                {copy.earningsAndHoursSection}
              </h2>

              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {copy.incomeModeLabel}
                </span>
                <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
                  <button
                    type="button"
                    onClick={() => updateField('incomeMode', 'hours_rate')}
                    className={`py-1.5 px-2 text-xs font-semibold rounded-md transition-colors ${
                      inputs.incomeMode === 'hours_rate'
                        ? 'bg-white text-[#1E40AF] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {copy.incomeModeHours}
                  </button>
                  <button
                    type="button"
                    onClick={() => updateField('incomeMode', 'direct_net')}
                    className={`py-1.5 px-2 text-xs font-semibold rounded-md transition-colors ${
                      inputs.incomeMode === 'direct_net'
                        ? 'bg-white text-[#1E40AF] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {copy.incomeModeDirect}
                  </button>
                </div>
              </div>

              {inputs.incomeMode === 'hours_rate' ? (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="currentHours"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        {copy.currentHoursLabel}
                      </label>
                      <input
                        id="currentHours"
                        type="number"
                        min={0}
                        max={80}
                        step={0.5}
                        value={inputs.currentWeeklyHours}
                        onChange={(e) =>
                          updateField(
                            'currentWeeklyHours',
                            Math.max(0, Number(e.target.value))
                          )
                        }
                        className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg font-mono-tabular focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="targetHours"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        {copy.targetHoursLabel}
                      </label>
                      <input
                        id="targetHours"
                        type="number"
                        min={0}
                        max={80}
                        step={0.5}
                        value={inputs.targetWeeklyHours}
                        onChange={(e) =>
                          updateField(
                            'targetWeeklyHours',
                            Math.max(0, Number(e.target.value))
                          )
                        }
                        className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg font-mono-tabular focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="hourlyWage"
                        className="text-xs font-semibold text-slate-700"
                      >
                        {copy.hourlyWageLabel}
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          updateField(
                            'hourlyWage',
                            inputs.thresholds.nlwHourlyRate
                          )
                        }
                        className="text-xs font-semibold text-[#1E40AF] hover:underline"
                      >
                        {copy.useNlwButton}
                      </button>
                    </div>
                    <input
                      id="hourlyWage"
                      type="number"
                      min={0}
                      step={0.01}
                      value={inputs.hourlyWage}
                      onChange={(e) =>
                        updateField(
                          'hourlyWage',
                          Math.max(0, Number(e.target.value))
                        )
                      }
                      className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg font-mono-tabular focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                    />
                  </div>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="currentDirectNet"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      {copy.currentDirectNetLabel}
                    </label>
                    <input
                      id="currentDirectNet"
                      type="number"
                      min={0}
                      step={25}
                      value={inputs.currentDirectNetMonthly}
                      onChange={(e) =>
                        updateField(
                          'currentDirectNetMonthly',
                          Math.max(0, Number(e.target.value))
                        )
                      }
                      className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg font-mono-tabular focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="targetDirectNet"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      {copy.targetDirectNetLabel}
                    </label>
                    <input
                      id="targetDirectNet"
                      type="number"
                      min={0}
                      step={25}
                      value={inputs.targetDirectNetMonthly}
                      onChange={(e) =>
                        updateField(
                          'targetDirectNetMonthly',
                          Math.max(0, Number(e.target.value))
                        )
                      }
                      className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg font-mono-tabular focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="pensionPct"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    {copy.pensionPctLabel}
                  </label>
                  <input
                    id="pensionPct"
                    type="number"
                    min={0}
                    max={60}
                    step={0.5}
                    value={inputs.pensionContributionPct}
                    onChange={(e) =>
                      updateField(
                        'pensionContributionPct',
                        Math.min(60, Math.max(0, Number(e.target.value)))
                      )
                    }
                    className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg font-mono-tabular focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="payFrequency"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    {copy.payFrequencyLabel}
                  </label>
                  <select
                    id="payFrequency"
                    value={inputs.payFrequency}
                    onChange={(e) => {
                      const freq = e.target.value as PayFrequency;
                      setActivePreset(null);
                      setInputs((prev) => ({
                        ...prev,
                        payFrequency: freq,
                        simulateTwoPaydaysInPeriod:
                          freq !== 'monthly'
                            ? true
                            : prev.simulateTwoPaydaysInPeriod,
                      }));
                    }}
                    className="w-full h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                  >
                    <option value="monthly">
                      {copy.payFrequencies.monthly}
                    </option>
                    <option value="four_weekly">
                      {copy.payFrequencies.four_weekly}
                    </option>
                    <option value="fortnightly">
                      {copy.payFrequencies.fortnightly}
                    </option>
                  </select>
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs font-medium text-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={inputs.simulateTwoPaydaysInPeriod}
                  onChange={(e) =>
                    updateField('simulateTwoPaydaysInPeriod', e.target.checked)
                  }
                  className="w-4 h-4 rounded border-slate-300 text-[#D97706] focus:ring-[#D97706]"
                />
                <span>{copy.simulateTwoPaydaysLabel}</span>
              </label>
            </div>

            {/* Editable 2026/27 Thresholds Accordion */}
            <div className="border-t border-slate-200 pt-4">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setShowThresholds((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E40AF] hover:underline"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {showThresholds
                      ? copy.thresholdsToggleHide
                      : copy.thresholdsToggleShow}
                  </span>
                </button>
                {showThresholds && (
                  <button
                    type="button"
                    onClick={() =>
                      updateField('thresholds', {...DEFAULT_THRESHOLDS_2026})
                    }
                    className="text-xs text-slate-500 hover:text-slate-800 underline"
                  >
                    {copy.resetThresholds}
                  </button>
                )}
              </div>

              {showThresholds && (
                <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block font-medium text-slate-600 mb-1">
                      {copy.workAllowanceHousingLabel}
                    </label>
                    <input
                      type="number"
                      value={inputs.thresholds.workAllowanceWithHousing}
                      onChange={(e) =>
                        updateThreshold(
                          'workAllowanceWithHousing',
                          Number(e.target.value)
                        )
                      }
                      className="w-full h-9 px-2.5 border border-slate-300 rounded-md font-mono-tabular"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-slate-600 mb-1">
                      {copy.workAllowanceNoHousingLabel}
                    </label>
                    <input
                      type="number"
                      value={inputs.thresholds.workAllowanceNoHousing}
                      onChange={(e) =>
                        updateThreshold(
                          'workAllowanceNoHousing',
                          Number(e.target.value)
                        )
                      }
                      className="w-full h-9 px-2.5 border border-slate-300 rounded-md font-mono-tabular"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-slate-600 mb-1">
                      {copy.taperRateLabel}
                    </label>
                    <input
                      type="number"
                      value={inputs.thresholds.taperRatePct}
                      onChange={(e) =>
                        updateThreshold('taperRatePct', Number(e.target.value))
                      }
                      className="w-full h-9 px-2.5 border border-slate-300 rounded-md font-mono-tabular"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-slate-600 mb-1">
                      {copy.surplusThresholdLabel}
                    </label>
                    <input
                      type="number"
                      value={inputs.thresholds.surplusEarningsThreshold}
                      onChange={(e) =>
                        updateThreshold(
                          'surplusEarningsThreshold',
                          Number(e.target.value)
                        )
                      }
                      className="w-full h-9 px-2.5 border border-slate-300 rounded-md font-mono-tabular"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-slate-600 mb-1">
                      {copy.aetSingleLabel}
                    </label>
                    <input
                      type="number"
                      value={inputs.thresholds.aetSingle}
                      onChange={(e) =>
                        updateThreshold('aetSingle', Number(e.target.value))
                      }
                      className="w-full h-9 px-2.5 border border-slate-300 rounded-md font-mono-tabular"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-slate-600 mb-1">
                      {copy.aetCoupleLabel}
                    </label>
                    <input
                      type="number"
                      value={inputs.thresholds.aetCouple}
                      onChange={(e) =>
                        updateThreshold('aetCouple', Number(e.target.value))
                      }
                      className="w-full h-9 px-2.5 border border-slate-300 rounded-md font-mono-tabular"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Notes field */}
            <div className="border-t border-slate-200 pt-4">
              <label
                htmlFor="userNotes"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                {copy.notesLabel}
              </label>
              <textarea
                id="userNotes"
                rows={2}
                value={inputs.notes}
                onChange={(e) => updateField('notes', e.target.value)}
                placeholder={copy.notesPlaceholder}
                className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
              />
            </div>
          </div>

          {/* Right Column: Comparator + AET + Two-Payday + Scotland Note */}
          <div id="comparator" className="lg:col-span-7 space-y-6">
            {/* Side-by-Side Scenario Comparator */}
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="mb-4">
                <h2 className="text-lg font-bold text-slate-900">
                  {copy.comparatorTitle}
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  {copy.comparatorSubtitle}
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs text-slate-500">
                      <th className="py-2.5 pr-3 text-left font-semibold">
                        {copy.colMetric}
                      </th>
                      <th className="py-2.5 px-3 text-right font-semibold">
                        {copy.colCurrent}
                      </th>
                      <th className="py-2.5 px-3 text-right font-semibold text-[#1E40AF]">
                        {copy.colTarget}
                      </th>
                      <th className="py-2.5 pl-3 text-right font-semibold">
                        {copy.colDifference}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {inputs.incomeMode === 'hours_rate' && (
                      <tr className="hover:bg-slate-50/70">
                        <td className="py-2.5 pr-3 text-slate-700">
                          {copy.rowWeeklyHours}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono-tabular">
                          {summary.current.weeklyHours}h
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono-tabular font-semibold text-[#1E40AF]">
                          {summary.target.weeklyHours}h
                        </td>
                        <td className="py-2.5 pl-3 text-right font-mono-tabular text-slate-600">
                          {summary.target.weeklyHours -
                            summary.current.weeklyHours >=
                          0
                            ? '+'
                            : ''}
                          {(
                            summary.target.weeklyHours -
                            summary.current.weeklyHours
                          ).toFixed(1)}
                          h
                        </td>
                      </tr>
                    )}
                    <tr className="hover:bg-slate-50/70">
                      <td className="py-2.5 pr-3 text-slate-700">
                        {copy.rowMonthlyGross}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-tabular">
                        {formatGbp(summary.current.monthlyGrossEarnings)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-tabular font-semibold">
                        {formatGbp(summary.target.monthlyGrossEarnings)}
                      </td>
                      <td className="py-2.5 pl-3 text-right font-mono-tabular text-slate-700">
                        {formatSignedGbp(summary.deltaGrossMonthly)}
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50/70">
                      <td className="py-2.5 pr-3 text-slate-700">
                        {copy.rowIncomeTaxNi}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-tabular text-slate-600">
                        −
                        {formatGbp(
                          summary.current.monthlyIncomeTax +
                            summary.current.monthlyNationalInsurance
                        )}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-tabular text-slate-600">
                        −
                        {formatGbp(
                          summary.target.monthlyIncomeTax +
                            summary.target.monthlyNationalInsurance
                        )}
                      </td>
                      <td className="py-2.5 pl-3 text-right font-mono-tabular text-[#D97706]">
                        {formatSignedGbp(
                          -(
                            summary.target.monthlyIncomeTax +
                            summary.target.monthlyNationalInsurance -
                            summary.current.monthlyIncomeTax -
                            summary.current.monthlyNationalInsurance
                          )
                        )}
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50/70">
                      <td className="py-2.5 pr-3 text-slate-700">
                        {copy.rowPension} ({inputs.pensionContributionPct}%)
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-tabular text-slate-600">
                        −{formatGbp(summary.current.monthlyPensionContribution)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-tabular text-slate-600">
                        −{formatGbp(summary.target.monthlyPensionContribution)}
                      </td>
                      <td className="py-2.5 pl-3 text-right font-mono-tabular text-slate-600">
                        {formatSignedGbp(
                          -(
                            summary.target.monthlyPensionContribution -
                            summary.current.monthlyPensionContribution
                          )
                        )}
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50/70">
                      <td className="py-2.5 pr-3 text-slate-800 font-medium">
                        {copy.rowTakeHome}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-tabular">
                        {formatGbp(summary.current.netTakeHomePay)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-tabular font-semibold">
                        {formatGbp(summary.target.netTakeHomePay)}
                      </td>
                      <td className="py-2.5 pl-3 text-right font-mono-tabular text-[#059669] font-medium">
                        {formatSignedGbp(summary.deltaNetTakeHome)}
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50/70">
                      <td className="py-2.5 pr-3 text-slate-800 font-medium">
                        {copy.rowUcPayment}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-tabular text-[#1E40AF]">
                        {formatGbp(summary.current.finalMonthlyUcPayment)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-tabular font-semibold text-[#1E40AF]">
                        {formatGbp(summary.target.finalMonthlyUcPayment)}
                      </td>
                      <td className="py-2.5 pl-3 text-right font-mono-tabular text-[#D97706] font-medium">
                        {formatSignedGbp(summary.deltaUcPayment)}
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50/70">
                      <td className="py-2.5 pr-3 text-slate-700">
                        {copy.rowNetChildcare}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-tabular text-slate-600">
                        −{formatGbp(summary.current.netChildcareOutOfPocket)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-tabular text-slate-600">
                        −{formatGbp(summary.target.netChildcareOutOfPocket)}
                      </td>
                      <td className="py-2.5 pl-3 text-right font-mono-tabular text-slate-600">
                        {formatSignedGbp(-summary.deltaChildcareOutOfPocket)}
                      </td>
                    </tr>
                    <tr className="bg-emerald-50/50 font-bold">
                      <td className="py-3 pr-3 text-slate-900">
                        {copy.rowDisposableTotal}
                      </td>
                      <td className="py-3 px-3 text-right font-mono-tabular text-slate-900">
                        {formatGbp(
                          summary.current.totalNetHouseholdDisposableIncome
                        )}
                      </td>
                      <td className="py-3 px-3 text-right font-mono-tabular text-[#059669]">
                        {formatGbp(
                          summary.target.totalNetHouseholdDisposableIncome
                        )}
                      </td>
                      <td
                        className={`py-3 pl-3 text-right font-mono-tabular ${
                          summary.deltaDisposableIncome >= 0
                            ? 'text-[#059669]'
                            : 'text-rose-700'
                        }`}
                      >
                        {formatSignedGbp(summary.deltaDisposableIncome)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* AET Threshold & Two-Payday Assessment Period Cards */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              {/* AET Status */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {copy.aetAlertTitle} ({formatGbp(summary.target.aetThreshold, 0)}/mo)
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 font-mono-tabular">
                    {copy.colCurrent}: {formatGbp(summary.current.monthlyGrossEarnings)} → {copy.colTarget}: {formatGbp(summary.target.monthlyGrossEarnings)}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs font-semibold shrink-0">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border ${
                      summary.current.aetStatus === 'light_touch'
                        ? 'bg-emerald-50 border-emerald-200 text-[#059669]'
                        : 'bg-amber-50 border-amber-200 text-[#D97706]'
                    }`}
                  >
                    {summary.current.aetStatus === 'light_touch'
                      ? copy.aetLightTouchLabel
                      : copy.aetIntensiveLabel}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border ${
                      summary.target.aetStatus === 'light_touch'
                        ? 'bg-emerald-50 border-emerald-200 text-[#059669]'
                        : 'bg-amber-50 border-amber-200 text-[#D97706]'
                    }`}
                  >
                    {summary.target.aetStatus === 'light_touch'
                      ? copy.aetLightTouchLabel
                      : copy.aetIntensiveLabel}
                  </span>
                </div>
              </div>

              {/* Two-Payday Assessment Period Simulator */}
              <div className="border-t border-slate-200 pt-5 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <AlertTriangle
                      className={`w-4 h-4 shrink-0 ${
                        summary.twoPaydaySimulation.active
                          ? 'text-[#D97706]'
                          : 'text-slate-400'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{copy.twoPaydayCardTitle}</span>
                  </h3>
                  <span className="text-xs font-mono-tabular text-slate-500">
                    {copy.payFrequencies[inputs.payFrequency]}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                    <div className="text-[11px] text-slate-500">
                      {copy.twoPaydaySingleGross}
                    </div>
                    <div className="text-sm font-bold font-mono-tabular text-slate-900 mt-0.5">
                      {formatGbp(summary.twoPaydaySimulation.singlePaydayGross)}
                    </div>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                    <div className="text-[11px] text-slate-500">
                      {copy.twoPaydayPeriodGross}
                    </div>
                    <div className="text-sm font-bold font-mono-tabular text-slate-900 mt-0.5">
                      {formatGbp(
                        summary.twoPaydaySimulation.twoPaydayPeriodGross
                      )}
                    </div>
                  </div>
                  <div className="bg-amber-50/70 border border-amber-200 rounded-lg p-3">
                    <div className="text-[11px] text-amber-900">
                      {copy.twoPaydayUcResult}
                    </div>
                    <div className="text-sm font-bold font-mono-tabular text-[#D97706] mt-0.5">
                      {formatGbp(summary.twoPaydaySimulation.twoPaydayUcPayment)}
                    </div>
                  </div>
                  <div className="bg-amber-50/70 border border-amber-200 rounded-lg p-3">
                    <div className="text-[11px] text-amber-900">
                      {copy.twoPaydayDrop}
                    </div>
                    <div className="text-sm font-bold font-mono-tabular text-[#D97706] mt-0.5">
                      −{formatGbp(summary.twoPaydaySimulation.ucDropVsNormalMonth)}
                    </div>
                  </div>
                </div>

                <div
                  className={`text-xs rounded-lg px-3.5 py-2.5 border ${
                    summary.twoPaydaySimulation.surplusEarningsTriggered
                      ? 'bg-amber-50 border-amber-200 text-amber-950'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  {summary.twoPaydaySimulation.surplusEarningsTriggered ? (
                    <span>
                      <strong>{copy.surplusTriggeredText}</strong>{' '}
                      <span className="font-mono-tabular font-bold">
                        {formatGbp(
                          summary.twoPaydaySimulation.surplusCarryoverAmount
                        )}
                      </span>
                    </span>
                  ) : (
                    <span>{copy.surplusClearText}</span>
                  )}
                </div>
              </div>

              {/* Scotland Nation Note */}
              {inputs.nation === 'scotland' && (
                <div className="border-t border-slate-200 pt-4">
                  <div className="flex items-start gap-2.5 bg-blue-50/60 border border-blue-200 rounded-lg p-3.5 text-xs text-slate-800">
                    <Info
                      className="w-4 h-4 text-[#1E40AF] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="font-bold text-[#1E40AF]">
                        {copy.scotlandNoteTitle}
                      </div>
                      <p className="mt-1 leading-relaxed text-slate-700">
                        {copy.scotlandNoteBody}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Export, Share & Print Action Bar */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copy.actionsBar.exportCsv}</span>
              </button>

              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copy.actionsBar.exportJson}</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copy.actionsBar.importJson}</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                onChange={handleImportJson}
                className="hidden"
              />

              <button
                type="button"
                onClick={handleCopyLink}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  copiedLink
                    ? 'bg-[#059669] text-white'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {copiedLink ? (
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>
                  {copiedLink
                    ? copy.actionsBar.copied
                    : copy.actionsBar.copyLink}
                </span>
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-amber-900 bg-amber-100 hover:bg-amber-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copy.actionsBar.whatsapp}</span>
              </a>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#1E40AF] hover:bg-blue-900 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copy.printA4}</span>
              </button>

              <button
                type="button"
                onClick={handleResetAll}
                className="ml-auto inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copy.actionsBar.resetAll}</span>
              </button>

              {importError && (
                <p className="w-full text-xs text-rose-700 mt-1">
                  {importError}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Interactive SVG Chart + Static Schematic SVG */}
        <section className="space-y-6">
          <UcCompositionChart
            rows={steppedRows}
            currentHours={inputs.currentWeeklyHours}
            targetHours={inputs.targetWeeklyHours}
            copy={copy}
          />
          <UkUcTaperCueSvg
            target={summary.target}
            taperRatePct={inputs.thresholds.taperRatePct}
            copy={copy}
          />
        </section>

        {/* Stepped Weekly Hours Sensitivity Table */}
        <section
          id="table"
          className="bg-white border border-slate-200 rounded-xl p-6"
        >
          <div className="mb-4">
            <h2 className="text-lg font-bold text-slate-900">
              {copy.tableTitle}
            </h2>
            <p className="text-sm text-slate-600 mt-1">{copy.tableSubtitle}</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500">
                  <th className="py-2.5 px-3 text-left font-semibold">
                    {copy.tableCols.hours}
                  </th>
                  <th className="py-2.5 px-3 text-right font-semibold">
                    {copy.tableCols.gross}
                  </th>
                  <th className="py-2.5 px-3 text-right font-semibold">
                    {copy.tableCols.takeHome}
                  </th>
                  <th className="py-2.5 px-3 text-right font-semibold">
                    {copy.tableCols.uc}
                  </th>
                  <th className="py-2.5 px-3 text-right font-semibold">
                    {copy.tableCols.childcareOut}
                  </th>
                  <th className="py-2.5 px-3 text-right font-semibold">
                    {copy.tableCols.disposable}
                  </th>
                  <th className="py-2.5 px-3 text-right font-semibold">
                    {copy.tableCols.emtr}
                  </th>
                  <th className="py-2.5 px-3 text-right font-semibold">
                    {copy.tableCols.gainHr}
                  </th>
                  <th className="py-2.5 px-3 text-right font-semibold">
                    {copy.tableCols.aet}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono-tabular">
                {steppedRows.map((row) => {
                  const isTargetMatch =
                    Math.abs(row.weeklyHours - inputs.targetWeeklyHours) < 0.6;
                  const isCurrentMatch =
                    Math.abs(row.weeklyHours - inputs.currentWeeklyHours) < 0.6;
                  return (
                    <tr
                      key={row.weeklyHours}
                      className={`transition-colors ${
                        isTargetMatch
                          ? 'bg-blue-50/70'
                          : isCurrentMatch
                          ? 'bg-slate-50'
                          : 'hover:bg-slate-50/70'
                      }`}
                    >
                      <td className="py-2.5 px-3 font-semibold text-slate-900 whitespace-nowrap">
                        {row.weeklyHours}h
                        {isTargetMatch && (
                          <span className="ml-2 font-sans text-[11px] font-semibold text-[#1E40AF]">
                            ({copy.colTarget})
                          </span>
                        )}
                        {!isTargetMatch && isCurrentMatch && (
                          <span className="ml-2 font-sans text-[11px] font-semibold text-slate-500">
                            ({copy.colCurrent})
                          </span>
                        )}
                      </td>
                      <td className="py-2.5 px-3 text-right text-slate-700">
                        {formatGbp(row.monthlyGross)}
                      </td>
                      <td className="py-2.5 px-3 text-right text-slate-800">
                        {formatGbp(row.netTakeHome)}
                      </td>
                      <td className="py-2.5 px-3 text-right text-[#1E40AF] font-semibold">
                        {formatGbp(row.ucPayment)}
                      </td>
                      <td className="py-2.5 px-3 text-right text-slate-600">
                        {formatGbp(row.netChildcareOutOfPocket)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-bold text-[#059669]">
                        {formatGbp(row.totalDisposableIncome)}
                      </td>
                      <td className="py-2.5 px-3 text-right text-[#D97706]">
                        {row.effectiveMarginalRatePct.toFixed(1)}%
                      </td>
                      <td className="py-2.5 px-3 text-right text-slate-800">
                        {formatGbp(row.netGainPerExtraHour)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-sans text-xs">
                        <span
                          className={
                            row.aetStatus === 'light_touch'
                              ? 'text-[#059669] font-semibold'
                              : 'text-[#D97706] font-medium'
                          }
                        >
                          {row.aetStatus === 'light_touch'
                            ? copy.aetLightTouchLabel
                            : copy.aetIntensiveLabel}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Editorial SEO Guide */}
        <article
          id="guide"
          className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
        >
          <section className="space-y-2.5">
            <h2 className="text-xl font-bold text-slate-900">
              {copy.editorialH2One}
            </h2>
            <h3 className="text-base font-semibold text-[#1E40AF]">
              {copy.editorialH3One}
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed max-w-4xl">
              {copy.editorialP1}
            </p>
            <p className="text-sm text-slate-700 leading-relaxed max-w-4xl">
              {copy.editorialP2}
            </p>
          </section>

          <section className="border-t border-slate-200 pt-6 space-y-2.5">
            <h2 className="text-xl font-bold text-slate-900">
              {copy.editorialH2Two}
            </h2>
            <h3 className="text-base font-semibold text-[#1E40AF]">
              {copy.editorialH3Two}
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed max-w-4xl">
              {copy.editorialP3}
            </p>
            <p className="text-sm text-slate-700 leading-relaxed max-w-4xl">
              {copy.editorialP4}
            </p>
          </section>

          <section className="border-t border-slate-200 pt-6 space-y-2.5">
            <h2 className="text-xl font-bold text-slate-900">
              {copy.editorialH2Three}
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed max-w-4xl">
              {copy.editorialP5}
            </p>
          </section>

          <section className="border-t border-slate-200 pt-6 space-y-3">
            <h3 className="text-base font-semibold text-[#1E40AF]">
              {copy.editorialStepByStepTitle}
            </h3>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-700 leading-relaxed max-w-4xl">
              {copy.editorialSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>

          <section className="border-t border-slate-200 pt-6 space-y-3">
            <h3 className="text-base font-semibold text-[#1E40AF]">
              {copy.editorialExamplesTitle}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {copy.editorialExamples.map((ex) => (
                <div
                  key={ex.title}
                  className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-1.5"
                >
                  <div className="text-xs font-bold text-slate-900">
                    {ex.title}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {ex.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </article>

        {/* FAQ Accordion */}
        <section
          id="faq"
          className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8"
        >
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 mb-4">
            <HelpCircle className="w-5 h-5 text-[#1E40AF]" aria-hidden="true" />
            <span>{copy.faqTitle}</span>
          </h2>

          <div className="divide-y divide-slate-200">
            {copy.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.q} className="py-3.5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left text-sm font-semibold text-slate-900 hover:text-[#1E40AF] transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-slate-500 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed max-w-4xl">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Related Tools in bastelar.com (3 official canonical links) */}
        <section
          id="related-tools"
          aria-label={copy.relatedToolsTitle}
          className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-4"
        >
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {copy.relatedToolsTitle}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              {copy.relatedToolsSubtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {RELATED_TOOLS.map((tool) => {
              const title =
                lang === 'es'
                  ? tool.nameEs
                  : lang === 'de'
                  ? tool.nameDe
                  : tool.nameEn;
              const desc =
                lang === 'es'
                  ? tool.descEs
                  : lang === 'de'
                  ? tool.descDe
                  : tool.descEn;
              return (
                <a
                  key={tool.id}
                  href={tool.url}
                  className="group block bg-slate-50 hover:bg-blue-50/50 border border-slate-200 hover:border-[#1E40AF] rounded-xl p-4 transition-colors"
                >
                  <div className="text-sm font-bold text-slate-900 group-hover:text-[#1E40AF]">
                    {title}
                  </div>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {desc}
                  </p>
                  <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF]">
                    <span>{copy.openToolLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                </a>
              );
            })}
          </div>
        </section>

        {/* About Us, Legal, Privacy, Cookies & Contact (visible in initial DOM) */}
        <section
          id="about"
          className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
        >
          <div className="space-y-2.5">
            <h2 className="text-lg font-bold text-slate-900">
              {copy.aboutTitle}
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed max-w-4xl">
              {copy.aboutP1}
            </p>
            <p className="text-sm text-slate-700 leading-relaxed max-w-4xl">
              {copy.aboutP2}
            </p>
            <p className="text-xs text-slate-600 leading-relaxed max-w-4xl">
              {copy.aboutMethodNote}
            </p>
          </div>

          <div className="border-t border-slate-200 pt-5 grid grid-cols-1 md:grid-cols-2 gap-5 text-xs text-slate-700">
            <div id="privacy-local" className="space-y-1.5">
              <h3 className="text-sm font-bold text-slate-900">
                {copy.privacyTitle}
              </h3>
              <p className="leading-relaxed">{copy.privacyBody}</p>
              <a
                href={PRIVACY_POLICY_URL}
                className="inline-block font-semibold text-[#1E40AF] hover:underline"
              >
                {copy.privacyPolicyLinkLabel} →
              </a>
            </div>

            <div id="cookies-policy" className="space-y-1.5">
              <h3 className="text-sm font-bold text-slate-900">
                {copy.cookiesTitle}
              </h3>
              <p className="leading-relaxed">{copy.cookiesBody}</p>
            </div>

            <div id="legal-notice" className="space-y-1.5">
              <h3 className="text-sm font-bold text-slate-900">
                {copy.legalNoticeTitle}
              </h3>
              <p className="leading-relaxed">{copy.legalNoticeBody}</p>
            </div>

            <div id="contact" className="space-y-1.5">
              <h3 className="text-sm font-bold text-slate-900">
                {copy.contactTitle}
              </h3>
              <p className="leading-relaxed">{copy.contactBody}</p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-block font-semibold text-[#1E40AF] hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
        </section>

        {/* Transparent Educational & Legal Footer */}
        <footer className="bg-slate-100 border border-slate-200 rounded-xl p-6 text-xs text-slate-600 space-y-3">
          <nav
            aria-label="Legal and catalogue links"
            className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-slate-700"
          >
            <a
              href={HUB_HOME_URL}
              className="text-[#1E40AF] hover:underline whitespace-nowrap"
            >
              {copy.hubLinkLabel}
            </a>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <a
              href={PRIVACY_POLICY_URL}
              className="hover:text-[#1E40AF] hover:underline whitespace-nowrap"
            >
              {copy.privacyPolicyLinkLabel}
            </a>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <a
              href="#cookies-policy"
              className="hover:text-[#1E40AF] hover:underline whitespace-nowrap"
            >
              {copy.cookiesTitle}
            </a>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <a
              href="#legal-notice"
              className="hover:text-[#1E40AF] hover:underline whitespace-nowrap"
            >
              {copy.legalNoticeTitle}
            </a>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="hover:text-[#1E40AF] hover:underline whitespace-nowrap"
            >
              {CONTACT_EMAIL}
            </a>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <a
              href="#about"
              className="hover:text-[#1E40AF] hover:underline whitespace-nowrap"
            >
              {copy.aboutTitle}
            </a>
          </nav>

          <div className="pt-2 border-t border-slate-200/80 space-y-1.5">
            <div className="font-bold text-slate-800">{copy.disclaimerTitle}</div>
            <p className="leading-relaxed">{copy.disclaimerText}</p>
          </div>

          <div className="pt-2 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
            <span>
              UkUcTaperCue · {CANONICAL_URL} · 2026/27 DWP &amp; HMRC Reference Model
            </span>
            <span>Client-Side Static Web Utility</span>
          </div>
        </footer>
      </main>

      {/* Conditional Privacy Banner (hidden by default when no analytics/non-technical cookies exist) */}
      <ConditionalPrivacyBanner copy={copy} />

      {/* Dedicated A4 Print View */}
      <PrintSummarySheet
        inputs={inputs}
        summary={summary}
        steppedRows={steppedRows}
        copy={copy}
      />
    </div>
  );
}
