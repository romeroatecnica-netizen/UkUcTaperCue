import React from 'react';
import {TranslationPack} from '../utils/i18n';
import {UcScenarioResult, formatGbp} from '../utils/ucTaperEngine';

interface UkUcTaperCueSvgProps {
  target: UcScenarioResult;
  taperRatePct: number;
  copy: TranslationPack;
}

export const UkUcTaperCueSvg: React.FC<UkUcTaperCueSvgProps> = ({
  target,
  taperRatePct,
  copy,
}) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900">
          {copy.schematicTitle}
        </h3>
        <p className="text-xs text-slate-500 mt-1">
          Standard + Child + Housing + 85% Childcare + LCWRA/Carer → Work Allowance → {taperRatePct}% Taper → Household Net
        </p>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 880 176"
          className="w-full min-w-[680px] h-auto"
          role="img"
          aria-label={copy.schematicTitle}
        >
          <defs>
            <marker
              id="uc-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#94A3B8" />
            </marker>
          </defs>

          {/* Box 1: Maximum UC Award */}
          <rect
            x="8"
            y="16"
            width="192"
            height="140"
            rx="10"
            fill="#F8FAFC"
            stroke="#CBD5E1"
            strokeWidth="1.2"
          />
          <text x="22" y="40" className="fill-[#1E40AF] text-[11px] font-semibold">
            {copy.schematicStep1}
          </text>
          <text
            x="22"
            y="70"
            className="fill-slate-900 text-[20px] font-bold font-mono tabular-nums"
          >
            {formatGbp(target.maximumUcAward)}
          </text>
          <text x="22" y="96" className="fill-slate-600 text-[10px] font-mono tabular-nums">
            Std: {formatGbp(target.standardAllowance)}
          </text>
          <text x="22" y="113" className="fill-slate-600 text-[10px] font-mono tabular-nums">
            Child+LCWRA: {formatGbp(target.childElement + target.lcwraElement + target.carerElement)}
          </text>
          <text x="22" y="130" className="fill-slate-600 text-[10px] font-mono tabular-nums">
            Rent+Care: {formatGbp(target.housingElement + target.childcareElement)}
          </text>

          <line
            x1="204"
            y1="86"
            x2="228"
            y2="86"
            stroke="#94A3B8"
            strokeWidth="1.5"
            markerEnd="url(#uc-arrow)"
          />

          {/* Box 2: Work Allowance */}
          <rect
            x="232"
            y="16"
            width="192"
            height="140"
            rx="10"
            fill="#F8FAFC"
            stroke="#CBD5E1"
            strokeWidth="1.2"
          />
          <text x="246" y="40" className="fill-slate-800 text-[11px] font-semibold">
            {copy.schematicStep2}
          </text>
          <text
            x="246"
            y="70"
            className="fill-slate-900 text-[20px] font-bold font-mono tabular-nums"
          >
            {formatGbp(target.applicableWorkAllowance)}
          </text>
          <text x="246" y="96" className="fill-slate-600 text-[10px] font-mono tabular-nums">
            Net Pay: {formatGbp(target.ucComputableEarnedIncome)}
          </text>
          <text x="246" y="113" className="fill-slate-600 text-[10px] font-mono tabular-nums">
            Excess: {formatGbp(target.excessEarningsOverAllowance)}
          </text>
          <text x="246" y="130" className="fill-[#059669] text-[10px] font-medium">
            {target.eligibleForWorkAllowance ? 'Protected earnings floor' : 'No children / LCWRA'}
          </text>

          <line
            x1="428"
            y1="86"
            x2="452"
            y2="86"
            stroke="#94A3B8"
            strokeWidth="1.5"
            markerEnd="url(#uc-arrow)"
          />

          {/* Box 3: 55% Taper Deduction */}
          <rect
            x="456"
            y="16"
            width="192"
            height="140"
            rx="10"
            fill="#FFFBEB"
            stroke="#FCD34D"
            strokeWidth="1.2"
          />
          <text x="470" y="40" className="fill-[#B45309] text-[11px] font-semibold">
            {copy.schematicStep3}
          </text>
          <text
            x="470"
            y="70"
            className="fill-[#D97706] text-[20px] font-bold font-mono tabular-nums"
          >
            −{formatGbp(target.ucTaperDeduction)}
          </text>
          <text x="470" y="96" className="fill-slate-700 text-[10px] font-mono tabular-nums">
            {taperRatePct}% × {formatGbp(target.excessEarningsOverAllowance)}
          </text>
          <text x="470" y="113" className="fill-slate-700 text-[10px] font-mono tabular-nums">
            UC Paid: {formatGbp(target.finalMonthlyUcPayment)}
          </text>
          <text x="470" y="130" className="fill-[#059669] text-[10px] font-mono tabular-nums">
            Pension UC Saved: +{formatGbp(target.pensionUcRecoveryAmount)}
          </text>

          <line
            x1="652"
            y1="86"
            x2="676"
            y2="86"
            stroke="#94A3B8"
            strokeWidth="1.5"
            markerEnd="url(#uc-arrow)"
          />

          {/* Box 4: Net Household Disposable Income */}
          <rect
            x="680"
            y="16"
            width="192"
            height="140"
            rx="10"
            fill="#ECFDF5"
            stroke="#6EE7B7"
            strokeWidth="1.2"
          />
          <text x="694" y="40" className="fill-[#047857] text-[11px] font-semibold">
            {copy.schematicStep4}
          </text>
          <text
            x="694"
            y="70"
            className="fill-[#059669] text-[20px] font-bold font-mono tabular-nums"
          >
            {formatGbp(target.totalNetHouseholdDisposableIncome)}
          </text>
          <text x="694" y="96" className="fill-slate-700 text-[10px] font-mono tabular-nums">
            Pay + UC: {formatGbp(target.netTakeHomePay + target.finalMonthlyUcPayment)}
          </text>
          <text x="694" y="113" className="fill-slate-700 text-[10px] font-mono tabular-nums">
            Childcare Net: −{formatGbp(target.netChildcareOutOfPocket)}
          </text>
          <text x="694" y="130" className="fill-slate-700 text-[10px] font-mono tabular-nums">
            EMTR: {target.marginalEffectiveTaxRatePct.toFixed(1)}%
          </text>
        </svg>
      </div>
    </div>
  );
};
