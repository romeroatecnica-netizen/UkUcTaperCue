import React from 'react';
import {CANONICAL_URL} from '../config/seo';
import {TranslationPack} from '../utils/i18n';
import {
  SteppedHoursRow,
  UcComparisonSummary,
  UcSimulatorInputs,
  formatGbp,
} from '../utils/ucTaperEngine';

interface PrintSummarySheetProps {
  inputs: UcSimulatorInputs;
  summary: UcComparisonSummary;
  steppedRows: SteppedHoursRow[];
  copy: TranslationPack;
}

export const PrintSummarySheet: React.FC<PrintSummarySheetProps> = ({
  inputs,
  summary,
  steppedRows,
  copy,
}) => {
  const today = new Date().toISOString().slice(0, 10);

  return (
    <section className="print-only bg-white text-slate-900 p-2">
      <div className="border-b border-slate-300 pb-3 mb-4 flex items-baseline justify-between">
        <div>
          <h1 className="text-lg font-bold text-slate-900">
            {copy.printHeaderTitle}
          </h1>
          <p className="text-[11px] text-slate-600 mt-0.5">
            {copy.householdOptions[inputs.householdType]} · {copy.nationOptions[inputs.nation]} · {inputs.eligibleChildren} child(ren)
          </p>
        </div>
        <div className="text-right text-[10px] text-slate-500 font-mono tabular-nums">
          <div>{copy.printGeneratedOn}</div>
          <div>{today} · {CANONICAL_URL}</div>
        </div>
      </div>

      {/* Key Results Strip */}
      <div className="grid grid-cols-4 gap-3 mb-4 print-break-avoid">
        <div className="border border-slate-300 rounded p-2.5">
          <div className="text-[10px] text-slate-500">{copy.kpiMaxUcAward}</div>
          <div className="text-sm font-bold font-mono tabular-nums mt-0.5">
            {formatGbp(summary.target.maximumUcAward)}
          </div>
        </div>
        <div className="border border-slate-300 rounded p-2.5">
          <div className="text-[10px] text-slate-500">{copy.kpiWorkAllowance}</div>
          <div className="text-sm font-bold font-mono tabular-nums mt-0.5">
            {formatGbp(summary.target.applicableWorkAllowance)}
          </div>
        </div>
        <div className="border border-slate-300 rounded p-2.5">
          <div className="text-[10px] text-slate-500">{copy.kpiEstimatedUc}</div>
          <div className="text-sm font-bold text-[#1E40AF] font-mono tabular-nums mt-0.5">
            {formatGbp(summary.target.finalMonthlyUcPayment)}
          </div>
        </div>
        <div className="border border-slate-300 rounded p-2.5">
          <div className="text-[10px] text-slate-500">{copy.kpiTargetDisposable}</div>
          <div className="text-sm font-bold text-[#059669] font-mono tabular-nums mt-0.5">
            {formatGbp(summary.target.totalNetHouseholdDisposableIncome)}
          </div>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="mb-4 print-break-avoid">
        <h2 className="text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5">
          {copy.comparatorTitle}
        </h2>
        <table className="w-full border-collapse border border-slate-300 text-[11px]">
          <thead>
            <tr className="bg-slate-100">
              <th className="border border-slate-300 px-2 py-1 text-left">{copy.colMetric}</th>
              <th className="border border-slate-300 px-2 py-1 text-right">{copy.colCurrent}</th>
              <th className="border border-slate-300 px-2 py-1 text-right">{copy.colTarget}</th>
              <th className="border border-slate-300 px-2 py-1 text-right">{copy.colDifference}</th>
            </tr>
          </thead>
          <tbody className="font-mono tabular-nums">
            <tr>
              <td className="border border-slate-300 px-2 py-1 font-sans">{copy.rowMonthlyGross}</td>
              <td className="border border-slate-300 px-2 py-1 text-right">{formatGbp(summary.current.monthlyGrossEarnings)}</td>
              <td className="border border-slate-300 px-2 py-1 text-right">{formatGbp(summary.target.monthlyGrossEarnings)}</td>
              <td className="border border-slate-300 px-2 py-1 text-right">{formatGbp(summary.deltaGrossMonthly)}</td>
            </tr>
            <tr>
              <td className="border border-slate-300 px-2 py-1 font-sans">{copy.rowIncomeTaxNi}</td>
              <td className="border border-slate-300 px-2 py-1 text-right">-{formatGbp(summary.current.monthlyIncomeTax + summary.current.monthlyNationalInsurance)}</td>
              <td className="border border-slate-300 px-2 py-1 text-right">-{formatGbp(summary.target.monthlyIncomeTax + summary.target.monthlyNationalInsurance)}</td>
              <td className="border border-slate-300 px-2 py-1 text-right">{formatGbp(-(summary.target.monthlyIncomeTax + summary.target.monthlyNationalInsurance - summary.current.monthlyIncomeTax - summary.current.monthlyNationalInsurance))}</td>
            </tr>
            <tr>
              <td className="border border-slate-300 px-2 py-1 font-sans">{copy.rowPension} ({inputs.pensionContributionPct}%)</td>
              <td className="border border-slate-300 px-2 py-1 text-right">-{formatGbp(summary.current.monthlyPensionContribution)}</td>
              <td className="border border-slate-300 px-2 py-1 text-right">-{formatGbp(summary.target.monthlyPensionContribution)}</td>
              <td className="border border-slate-300 px-2 py-1 text-right">{formatGbp(-(summary.target.monthlyPensionContribution - summary.current.monthlyPensionContribution))}</td>
            </tr>
            <tr>
              <td className="border border-slate-300 px-2 py-1 font-sans">{copy.rowTakeHome}</td>
              <td className="border border-slate-300 px-2 py-1 text-right">{formatGbp(summary.current.netTakeHomePay)}</td>
              <td className="border border-slate-300 px-2 py-1 text-right">{formatGbp(summary.target.netTakeHomePay)}</td>
              <td className="border border-slate-300 px-2 py-1 text-right">{formatGbp(summary.deltaNetTakeHome)}</td>
            </tr>
            <tr>
              <td className="border border-slate-300 px-2 py-1 font-sans">{copy.rowUcPayment}</td>
              <td className="border border-slate-300 px-2 py-1 text-right">{formatGbp(summary.current.finalMonthlyUcPayment)}</td>
              <td className="border border-slate-300 px-2 py-1 text-right">{formatGbp(summary.target.finalMonthlyUcPayment)}</td>
              <td className="border border-slate-300 px-2 py-1 text-right">{formatGbp(summary.deltaUcPayment)}</td>
            </tr>
            <tr>
              <td className="border border-slate-300 px-2 py-1 font-sans">{copy.rowNetChildcare}</td>
              <td className="border border-slate-300 px-2 py-1 text-right">-{formatGbp(summary.current.netChildcareOutOfPocket)}</td>
              <td className="border border-slate-300 px-2 py-1 text-right">-{formatGbp(summary.target.netChildcareOutOfPocket)}</td>
              <td className="border border-slate-300 px-2 py-1 text-right">{formatGbp(-summary.deltaChildcareOutOfPocket)}</td>
            </tr>
            <tr className="bg-slate-50 font-bold">
              <td className="border border-slate-300 px-2 py-1 font-sans">{copy.rowDisposableTotal}</td>
              <td className="border border-slate-300 px-2 py-1 text-right">{formatGbp(summary.current.totalNetHouseholdDisposableIncome)}</td>
              <td className="border border-slate-300 px-2 py-1 text-right">{formatGbp(summary.target.totalNetHouseholdDisposableIncome)}</td>
              <td className="border border-slate-300 px-2 py-1 text-right text-[#059669]">{formatGbp(summary.deltaDisposableIncome)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Marginal, AET & Two-Payday summary */}
      <div className="grid grid-cols-2 gap-3 mb-4 print-break-avoid text-[11px]">
        <div className="border border-slate-300 rounded p-2.5">
          <div className="font-bold text-slate-800 mb-1">
            {copy.kpiEmtr} &amp; {copy.kpiPensionUcSaved}
          </div>
          <div className="font-mono tabular-nums space-y-0.5">
            <div>Incremental EMTR: {summary.incrementalEffectiveMarginalRatePct.toFixed(1)}%</div>
            <div>Target Next-Hour EMTR: {summary.target.marginalEffectiveTaxRatePct.toFixed(1)}%</div>
            <div>{copy.kpiNetPerExtraHour}: {formatGbp(summary.incrementalNetGainPerExtraHour)}/hr</div>
            <div>{copy.kpiPensionUcSaved}: +{formatGbp(summary.target.pensionUcRecoveryAmount)}/mo</div>
          </div>
        </div>
        <div className="border border-slate-300 rounded p-2.5">
          <div className="font-bold text-slate-800 mb-1">
            {copy.aetAlertTitle} &amp; {copy.twoPaydayCardTitle}
          </div>
          <div className="font-mono tabular-nums space-y-0.5">
            <div>
              AET ({formatGbp(summary.target.aetThreshold, 0)}):{' '}
              {summary.target.aetStatus === 'light_touch' ? copy.aetLightTouchLabel : copy.aetIntensiveLabel}
            </div>
            <div>2-Payday Gross: {formatGbp(summary.twoPaydaySimulation.twoPaydayPeriodGross)}</div>
            <div>2-Payday UC: {formatGbp(summary.twoPaydaySimulation.twoPaydayUcPayment)}</div>
            <div>
              Surplus Carryover: {formatGbp(summary.twoPaydaySimulation.surplusCarryoverAmount)}
            </div>
          </div>
        </div>
      </div>

      {/* Stepped Hours Table */}
      <div className="mb-4 print-break-avoid">
        <h2 className="text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5">
          {copy.tableTitle}
        </h2>
        <table className="w-full border-collapse border border-slate-300 text-[10px] font-mono tabular-nums">
          <thead>
            <tr className="bg-slate-100 font-sans">
              <th className="border border-slate-300 px-1.5 py-1 text-left">{copy.tableCols.hours}</th>
              <th className="border border-slate-300 px-1.5 py-1 text-right">{copy.tableCols.gross}</th>
              <th className="border border-slate-300 px-1.5 py-1 text-right">{copy.tableCols.takeHome}</th>
              <th className="border border-slate-300 px-1.5 py-1 text-right">{copy.tableCols.uc}</th>
              <th className="border border-slate-300 px-1.5 py-1 text-right">{copy.tableCols.disposable}</th>
              <th className="border border-slate-300 px-1.5 py-1 text-right">{copy.tableCols.emtr}</th>
            </tr>
          </thead>
          <tbody>
            {steppedRows.map((row) => (
              <tr key={row.weeklyHours}>
                <td className="border border-slate-300 px-1.5 py-1">{row.weeklyHours}h</td>
                <td className="border border-slate-300 px-1.5 py-1 text-right">{formatGbp(row.monthlyGross)}</td>
                <td className="border border-slate-300 px-1.5 py-1 text-right">{formatGbp(row.netTakeHome)}</td>
                <td className="border border-slate-300 px-1.5 py-1 text-right">{formatGbp(row.ucPayment)}</td>
                <td className="border border-slate-300 px-1.5 py-1 text-right font-bold">{formatGbp(row.totalDisposableIncome)}</td>
                <td className="border border-slate-300 px-1.5 py-1 text-right">{row.effectiveMarginalRatePct.toFixed(1)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {inputs.notes.trim().length > 0 && (
        <div className="border border-slate-300 rounded p-2.5 mb-3 text-[10px]">
          <span className="font-bold">{copy.notesLabel}: </span>
          <span>{inputs.notes}</span>
        </div>
      )}

      <p className="text-[9px] text-slate-500 leading-relaxed">
        {copy.disclaimerText}
      </p>
    </section>
  );
};
