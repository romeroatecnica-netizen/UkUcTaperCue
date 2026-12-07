import React, {useState} from 'react';
import {TranslationPack} from '../utils/i18n';
import {SteppedHoursRow, formatGbp} from '../utils/ucTaperEngine';

interface UcCompositionChartProps {
  rows: SteppedHoursRow[];
  currentHours: number;
  targetHours: number;
  copy: TranslationPack;
}

export const UcCompositionChart: React.FC<UcCompositionChartProps> = ({
  rows,
  currentHours,
  targetHours,
  copy,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const width = 760;
  const height = 310;
  const padLeft = 64;
  const padRight = 56;
  const padTop = 28;
  const padBottom = 48;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const maxStackedY = Math.max(
    1800,
    ...rows.map((r) => r.netTakeHome + r.ucPayment)
  );
  // Round ceiling to nearest 500 for clean grid lines
  const yCeiling = Math.ceil(maxStackedY / 500) * 500;
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(yCeiling * f));

  const barStep = plotW / rows.length;
  const barWidth = Math.min(46, barStep * 0.54);

  const toY = (gbp: number) =>
    padTop + plotH - (Math.max(0, gbp) / yCeiling) * plotH;
  const toEmtrY = (pct: number) =>
    padTop + plotH - (Math.min(100, Math.max(0, pct)) / 100) * plotH;

  const emtrPath = rows
    .map((r, idx) => {
      const cx = padLeft + idx * barStep + barStep / 2;
      const cy = toEmtrY(r.effectiveMarginalRatePct);
      return `${idx === 0 ? 'M' : 'L'} ${cx.toFixed(1)} ${cy.toFixed(1)}`;
    })
    .join(' ');

  const activeRow = hoveredIdx !== null ? rows[hoveredIdx] : null;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-5">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">
            {copy.chartTitle}
          </h3>
          <p className="text-sm text-slate-600 mt-1">{copy.chartSubtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600 shrink-0">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs bg-[#059669]" aria-hidden="true" />
            <span>{copy.chartLegendTakeHome}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs bg-[#1E40AF]" aria-hidden="true" />
            <span>{copy.chartLegendUc}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs bg-rose-500/80" aria-hidden="true" />
            <span>{copy.chartLegendChildcare}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-4 h-0.5 bg-[#D97706]" aria-hidden="true" />
            <span>{copy.chartLegendEmtr}</span>
          </span>
        </div>
      </div>

      {/* Live readout strip above SVG for instant keyboard/hover legibility */}
      <div className="min-h-[32px] mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-700 bg-slate-50 border border-slate-200/80 rounded-lg px-3 py-1.5 tabular-nums">
        {activeRow ? (
          <>
            <span className="font-semibold text-slate-900">
              {activeRow.weeklyHours}h/wk
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {copy.chartLegendTakeHome}: <strong>{formatGbp(activeRow.netTakeHome)}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {copy.chartLegendUc}: <strong>{formatGbp(activeRow.ucPayment)}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {copy.rowDisposableTotal}:{' '}
              <strong className="text-[#059669]">
                {formatGbp(activeRow.totalDisposableIncome)}
              </strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              EMTR:{' '}
              <strong className="text-[#D97706]">
                {activeRow.effectiveMarginalRatePct.toFixed(1)}%
              </strong>
            </span>
          </>
        ) : (
          <span className="text-slate-500">
            Hover or focus any weekly hours column below to inspect exact monthly components and Effective Marginal Tax Rate.
          </span>
        )}
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full min-w-[540px] h-auto select-none"
          role="img"
          aria-label={copy.chartTitle}
        >
          {/* Horizontal grid lines */}
          {yTicks.map((tick) => {
            const y = toY(tick);
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="#E2E8F0"
                  strokeWidth={1}
                />
                <text
                  x={padLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-slate-500 text-[11px] font-mono tabular-nums"
                >
                  £{tick}
                </text>
              </g>
            );
          })}

          {/* Right Y-axis EMTR labels */}
          {[0, 50, 100].map((pct) => {
            const y = toEmtrY(pct);
            return (
              <text
                key={pct}
                x={width - padRight + 8}
                y={y + 4}
                textAnchor="start"
                className="fill-[#D97706] text-[11px] font-mono tabular-nums"
              >
                {pct}%
              </text>
            );
          })}

          {/* Stacked bars */}
          {rows.map((row, idx) => {
            const cx = padLeft + idx * barStep + barStep / 2;
            const x = cx - barWidth / 2;
            const baseY = toY(0);

            const takeHomeH = Math.max(0, baseY - toY(row.netTakeHome));
            const takeHomeY = baseY - takeHomeH;

            const ucH = Math.max(
              0,
              toY(row.netTakeHome) - toY(row.netTakeHome + row.ucPayment)
            );
            const ucY = takeHomeY - ucH;

            const childcareH = Math.max(
              0,
              baseY - toY(row.netChildcareOutOfPocket)
            );

            const isCurrent = Math.abs(row.weeklyHours - currentHours) < 0.6;
            const isTarget = Math.abs(row.weeklyHours - targetHours) < 0.6;
            const isHovered = hoveredIdx === idx;

            return (
              <g
                key={row.weeklyHours}
                tabIndex={0}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onFocus={() => setHoveredIdx(idx)}
                onBlur={() => setHoveredIdx(null)}
                className="cursor-pointer outline-none"
              >
                {/* Invisible hit zone */}
                <rect
                  x={padLeft + idx * barStep}
                  y={padTop}
                  width={barStep}
                  height={plotH + padBottom - 8}
                  fill={isHovered ? 'rgba(30, 64, 175, 0.04)' : 'transparent'}
                  rx={4}
                />

                {/* Take-Home Pay */}
                <rect
                  x={x}
                  y={takeHomeY}
                  width={barWidth}
                  height={takeHomeH}
                  fill="#059669"
                  opacity={isHovered ? 1 : 0.92}
                />

                {/* UC Payment */}
                <rect
                  x={x}
                  y={ucY}
                  width={barWidth}
                  height={ucH}
                  fill="#1E40AF"
                  opacity={isHovered ? 1 : 0.9}
                />

                {/* Net Childcare Out-of-Pocket marker at bottom edge */}
                {childcareH > 1 && (
                  <rect
                    x={x}
                    y={baseY - Math.min(childcareH, 16)}
                    width={barWidth}
                    height={Math.min(childcareH, 16)}
                    fill="#F43F5E"
                    opacity={0.85}
                  />
                )}

                {/* Marker tag for Current / Target hours */}
                {(isCurrent || isTarget) && (
                  <text
                    x={cx}
                    y={Math.max(14, ucY - 8)}
                    textAnchor="middle"
                    className={`text-[10px] font-semibold ${
                      isTarget ? 'fill-[#1E40AF]' : 'fill-slate-700'
                    }`}
                  >
                    {isTarget && isCurrent
                      ? 'Current / Target'
                      : isTarget
                      ? 'Target'
                      : 'Current'}
                  </text>
                )}

                {/* X-axis label */}
                <text
                  x={cx}
                  y={height - 22}
                  textAnchor="middle"
                  className="fill-slate-700 text-[11px] font-semibold font-mono tabular-nums"
                >
                  {row.weeklyHours}h
                </text>
                <text
                  x={cx}
                  y={height - 8}
                  textAnchor="middle"
                  className="fill-slate-500 text-[10px] font-mono tabular-nums"
                >
                  {formatGbp(row.totalDisposableIncome, 0)}
                </text>
              </g>
            );
          })}

          {/* Effective Marginal Tax Rate line overlay */}
          <path
            d={emtrPath}
            fill="none"
            stroke="#D97706"
            strokeWidth={2.5}
            strokeLinejoin="round"
          />
          {rows.map((r, idx) => {
            const cx = padLeft + idx * barStep + barStep / 2;
            const cy = toEmtrY(r.effectiveMarginalRatePct);
            return (
              <circle
                key={`emtr-${r.weeklyHours}`}
                cx={cx}
                cy={cy}
                r={hoveredIdx === idx ? 5.5 : 4}
                fill="#FFFFFF"
                stroke="#D97706"
                strokeWidth={2.2}
                pointerEvents="none"
              />
            );
          })}
        </svg>
      </div>
    </div>
  );
};
