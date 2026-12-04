import React, { useState } from 'react';
import { max } from 'd3-array';
import { scaleBand, scaleLinear } from 'd3-scale';
import { area as d3Area, line as d3Line, curveMonotoneX } from 'd3-shape';
import './GroupedComboChart.css';

const REGIONS = [
  { key: 'AMERICAS', label: 'Americas', color: '#27ae60' },
  { key: 'APAC', label: 'APAC', color: '#2980b9' },
  { key: 'EMEA', label: 'EMEA', color: '#8e44ad' },
];
const CAPEX = { key: 'Capex', label: 'Capex', color: '#e67e22' };

const BAR_MAX = 24;
const BAR_GAP = 2;
const M = { left: 48, right: 16 };
const COST_TOP = 28;
const COST_H = 170;
const CAPEX_TOP = COST_TOP + COST_H + 44;
const CAPEX_H = 80;
const HEIGHT = CAPEX_TOP + CAPEX_H + 28;

const money = (v) => `$${v}M`;

// Column with a 4px rounded data-end and a square baseline.
function columnPath(x, y, w, h) {
  const r = Math.min(4, w / 2, h);
  return `M${x},${y + h}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h}Z`;
}

// Horizontal padding of .combo-chart (1rem each side).
const PAD_X = 32;

export default function GroupedComboChart({ data, width: outerWidth }) {
  const width = Math.max(280, outerWidth - PAD_X);
  const [activeYear, setActiveYear] = useState(null);
  const [activeKey, setActiveKey] = useState(null);
  const [showTable, setShowTable] = useState(false);

  const x = scaleBand()
    .domain(data.map((d) => d.Year))
    .range([M.left, width - M.right])
    .paddingInner(0.3)
    .paddingOuter(0.15);
  const barW = Math.max(4, Math.min(BAR_MAX, (x.bandwidth() - BAR_GAP * (REGIONS.length - 1)) / REGIONS.length));
  const groupW = barW * REGIONS.length + BAR_GAP * (REGIONS.length - 1);

  const yCost = scaleLinear()
    .domain([0, max(data, (d) => max(REGIONS, (r) => d[r.key]))])
    .nice(3)
    .range([COST_TOP + COST_H, COST_TOP]);
  const yCapex = scaleLinear()
    .domain([0, max(data, (d) => d.Capex)])
    .nice(2)
    .range([CAPEX_TOP + CAPEX_H, CAPEX_TOP]);

  const cx = (d) => x(d.Year) + x.bandwidth() / 2;
  const line = d3Line()
    .x(cx)
    .y((d) => yCapex(d.Capex))
    .curve(curveMonotoneX);
  const area = d3Area()
    .x(cx)
    .y0(yCapex(0))
    .y1((d) => yCapex(d.Capex))
    .curve(curveMonotoneX);

  const dim = (key) => (activeKey && activeKey !== key ? 0.25 : 1);
  const active = activeYear === null ? null : data[activeYear];
  // Place the tooltip beside the hovered year, never over it; flip left near the right edge.
  const TIP_W = 160;
  const bandHalf = active ? x.step() / 2 : 0;
  const tipFlip = active ? cx(active) + bandHalf + 8 + TIP_W > width : false;
  const tipLeft = active ? (tipFlip ? cx(active) - bandHalf - 8 - TIP_W : cx(active) + bandHalf + 8) : 0;

  const legend = [...REGIONS, CAPEX];

  return (
    <div className="combo-chart">
      <div className="combo-chart__header">
        <div>
          <div className="combo-chart__title">Annual cost by region</div>
          <div className="combo-chart__subtitle">Operating cost and capital expenditure, 2014–2020, in $ millions</div>
        </div>
        <button className="combo-chart__toggle" type="button" onClick={() => setShowTable((s) => !s)}>
          {showTable ? 'Show chart' : 'Show table'}
        </button>
      </div>

      <ul className="combo-chart__legend">
        {legend.map((s) => (
          <li
            key={s.key}
            onMouseEnter={() => setActiveKey(s.key)}
            onMouseLeave={() => setActiveKey(null)}
            style={{ opacity: dim(s.key) }}>
            <span
              className={s.key === CAPEX.key ? 'swatch swatch--line' : 'swatch'}
              style={{ backgroundColor: s.color }}
            />
            {s.label}
          </li>
        ))}
      </ul>

      {showTable ? (
        <table className="combo-chart__table">
          <thead>
            <tr>
              <th>Year</th>
              {legend.map((s) => (
                <th key={s.key}>{s.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((d) => (
              <tr key={d.Year}>
                <td>{d.Year}</td>
                {legend.map((s) => (
                  <td key={s.key}>{money(d[s.key])}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="combo-chart__plot">
          <svg
            width={width}
            height={HEIGHT}
            role="img"
            aria-label="Column chart of annual cost by region from 2014 to 2020, with a line chart of capital expenditure below it">
            {/* Panel labels */}
            <text className="panel-label" x={M.left} y={COST_TOP - 14}>
              Cost by region
            </text>
            <text className="panel-label" x={M.left} y={CAPEX_TOP - 14}>
              Capex
            </text>

            {/* Gridlines + ticks */}
            {yCost.ticks(3).map((t) => (
              <g key={`c${t}`}>
                <line className={t === 0 ? 'baseline' : 'grid'} x1={M.left} x2={width - M.right} y1={yCost(t)} y2={yCost(t)} />
                <text className="tick" x={M.left - 8} y={yCost(t)} dy="0.32em" textAnchor="end">
                  {money(t)}
                </text>
              </g>
            ))}
            {yCapex.ticks(2).map((t) => (
              <g key={`x${t}`}>
                <line className={t === 0 ? 'baseline' : 'grid'} x1={M.left} x2={width - M.right} y1={yCapex(t)} y2={yCapex(t)} />
                <text className="tick" x={M.left - 8} y={yCapex(t)} dy="0.32em" textAnchor="end">
                  {money(t)}
                </text>
              </g>
            ))}

            {/* Hover band */}
            {active && (
              <rect
                className="hover-band"
                x={x(active.Year) - (x.step() - x.bandwidth()) / 2}
                y={COST_TOP - 6}
                width={x.step()}
                height={CAPEX_TOP + CAPEX_H - COST_TOP + 6}
                rx={6}
              />
            )}

            {/* Columns */}
            {data.map((d, i) => (
              <g key={d.Year} transform={`translate(${cx(d) - groupW / 2},0)`}>
                {REGIONS.map((r, j) => {
                  const y = yCost(d[r.key]);
                  return (
                    <path
                      key={r.key}
                      className="column"
                      d={columnPath(j * (barW + BAR_GAP), y, barW, yCost(0) - y)}
                      fill={r.color}
                      style={{ opacity: dim(r.key), animationDelay: `${i * 60 + j * 20}ms` }}
                    />
                  );
                })}
              </g>
            ))}

            {/* Capex line */}
            <g style={{ opacity: dim(CAPEX.key) }}>
              <path d={area(data)} fill={CAPEX.color} fillOpacity={0.1} />
              <path className="capex-line" d={line(data)} fill="none" stroke={CAPEX.color} strokeWidth={2} />
              {data.map((d, i) => (
                <circle
                  key={d.Year}
                  cx={cx(d)}
                  cy={yCapex(d.Capex)}
                  r={activeYear === i ? 6 : 4}
                  fill={CAPEX.color}
                  className="capex-dot"
                />
              ))}
              {/* Label the latest value only */}
              <text
                className="end-label"
                x={cx(data[data.length - 1])}
                y={yCapex(data[data.length - 1].Capex) - 12}
                textAnchor="middle">
                {money(data[data.length - 1].Capex)}
              </text>
            </g>

            {/* X axis */}
            {data.map((d) => (
              <text key={d.Year} className="tick" x={cx(d)} y={CAPEX_TOP + CAPEX_H + 18} textAnchor="middle">
                {d.Year}
              </text>
            ))}

            {/* Hit targets: one per year, spanning both panels */}
            {data.map((d, i) => (
              <rect
                key={d.Year}
                className="hit"
                x={x(d.Year) - (x.step() - x.bandwidth()) / 2}
                y={COST_TOP - 6}
                width={x.step()}
                height={CAPEX_TOP + CAPEX_H - COST_TOP + 6}
                tabIndex={0}
                aria-label={`${d.Year}: ${REGIONS.map((r) => `${r.label} ${money(d[r.key])}`).join(', ')}, Capex ${money(
                  d.Capex,
                )}`}
                onMouseEnter={() => setActiveYear(i)}
                onMouseLeave={() => setActiveYear(null)}
                onFocus={() => setActiveYear(i)}
                onBlur={() => setActiveYear(null)}
              />
            ))}
          </svg>

          {active && (
            <div className="combo-chart__tooltip" style={{ left: tipLeft, width: TIP_W }}>
              <div className="tooltip__year">{active.Year}</div>
              {legend.map((s) => (
                <div className="tooltip__row" key={s.key}>
                  <span
                    className={s.key === CAPEX.key ? 'swatch swatch--line' : 'swatch'}
                    style={{ backgroundColor: s.color }}
                  />
                  <span className="tooltip__label">{s.label}</span>
                  <span className="tooltip__value">{money(active[s.key])}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
