"use client";

import { CloudRain, Thermometer, TrendingUp } from "lucide-react";
import { useMemo, useState } from "react";

type StorageType = "open" | "ventilated" | "cold";

const STORAGE_PROFILES: Record<
  StorageType,
  { label: string; lossFactor: number; dailyCostRate: number; hint: string }
> = {
  open: {
    label: "Open-Air Yard",
    lossFactor: 1.0,
    dailyCostRate: 0.002,
    hint: "Minimal holding cost, highest ambient moisture & heat exposure.",
  },
  ventilated: {
    label: "Ventilated Structure",
    lossFactor: 0.56,
    dailyCostRate: 0.0045,
    hint: "Airflow lowers moisture accumulation with moderate upkeep cost.",
  },
  cold: {
    label: "Cold / Controlled",
    lossFactor: 0.24,
    dailyCostRate: 0.011,
    hint: "Strongest decay reduction, offset by higher daily storage cost.",
  },
};

export function CropFlowVisualizer() {
  const [days, setDays] = useState(30);
  const [temp, setTemp] = useState(30);
  const [humidity, setHumidity] = useState(68);
  const [priceShift, setPriceShift] = useState(18);
  const [storage, setStorage] = useState<StorageType>("ventilated");

  const model = useMemo(() => {
    const profile = STORAGE_PROFILES[storage];
    const baseLotKg = 1000;
    const basePrice = 20; // Illustrative baseline unit price for relative comparison

    const heatStress = Math.max(0, (temp - 20) * 0.0028);
    const moistureStress = Math.max(0, (humidity - 50) * 0.004);
    const durationStress = 0.0032;

    const points: {
      day: number;
      retainedPct: number;
      valueIndex: number;
      immediateIndex: number;
    }[] = [];

    for (let d = 0; d <= days; d += Math.max(1, Math.round(days / 12))) {
      const rate = (heatStress + moistureStress + durationStress) * profile.lossFactor;
      const lossFraction = Math.min(0.65, 1 - Math.exp(-rate * d));
      const retainedPct = (1 - lossFraction) * 100;
      const priceFactor = 1 + (priceShift / 100) * (d / Math.max(days, 1));
      const grossValue = (baseLotKg * (1 - lossFraction)) * (basePrice * priceFactor);
      const holdingCost = baseLotKg * basePrice * profile.dailyCostRate * d;
      const netValue = grossValue - holdingCost;
      const immediateValue = baseLotKg * basePrice;
      points.push({
        day: d,
        retainedPct,
        valueIndex: (netValue / immediateValue) * 100,
        immediateIndex: 100,
      });
    }

    // Ensure exact endpoint
    const endPoint = points[points.length - 1];
    if (endPoint.day !== days) {
      const rate = (heatStress + moistureStress + durationStress) * profile.lossFactor;
      const lossFraction = Math.min(0.65, 1 - Math.exp(-rate * days));
      const retainedPct = (1 - lossFraction) * 100;
      const priceFactor = 1 + priceShift / 100;
      const grossValue = baseLotKg * (1 - lossFraction) * (basePrice * priceFactor);
      const holdingCost = baseLotKg * basePrice * profile.dailyCostRate * days;
      points.push({
        day: days,
        retainedPct,
        valueIndex: ((grossValue - holdingCost) / (baseLotKg * basePrice)) * 100,
        immediateIndex: 100,
      });
    }

    const totalDriver = heatStress + moistureStress + durationStress || 1;
    const attribution = [
      {
        label: "Moisture / Humidity",
        share: Math.round((moistureStress / totalDriver) * 100),
        color: "#5b8def",
      },
      {
        label: "Ambient Heat",
        share: Math.round((heatStress / totalDriver) * 100),
        color: "#c8a97e",
      },
      {
        label: "Natural Aging",
        share: Math.max(
          0,
          100 -
            Math.round((moistureStress / totalDriver) * 100) -
            Math.round((heatStress / totalDriver) * 100)
        ),
        color: "#7fa67a",
      },
    ];

    const finalPt = points[points.length - 1];
    return {
      points,
      attribution,
      retainedPct: finalPt.retainedPct,
      netIndex: finalPt.valueIndex,
      deltaPct: finalPt.valueIndex - 100,
    };
  }, [days, temp, humidity, priceShift, storage]);

  // SVG polyline geometry (viewBox 480 x 190)
  const w = 480;
  const h = 190;
  const padX = 34;
  const padY = 20;
  const innerW = w - padX * 2;
  const innerH = h - padY * 2;

  const toX = (d: number) => padX + (d / Math.max(days, 1)) * innerW;
  const toY = (val: number) => {
    const clamped = Math.max(40, Math.min(140, val));
    return padY + (1 - (clamped - 40) / 100) * innerH;
  };

  const valueLine = model.points
    .map((p) => `${toX(p.day).toFixed(1)},${toY(p.valueIndex).toFixed(1)}`)
    .join(" ");
  const retainedLine = model.points
    .map((p) => `${toX(p.day).toFixed(1)},${toY(p.retainedPct).toFixed(1)}`)
    .join(" ");
  const baselineY = toY(100);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#080b09]">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#0c110d] px-5 py-3.5">
        <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#d6dce5]">
          <span className="h-2 w-2 rounded-full bg-[#7fa67a]" />
          <span>CropFlow What-If Decision Simulator</span>
        </div>
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#8ea88a]">
          Illustrative Conceptual Model · Not Field-Calibrated Data
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 p-5 sm:p-6 lg:grid-cols-12">
        {/* Controls Column */}
        <div className="space-y-5 lg:col-span-5">
          {/* Storage mode selector */}
          <div>
            <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#a1a1aa]">
              Storage Environment
            </p>
            <div className="grid grid-cols-3 gap-2">
              {(Object.keys(STORAGE_PROFILES) as StorageType[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setStorage(key)}
                  className={`rounded-lg border px-2 py-2 font-mono text-[10px] transition-all ${
                    storage === key
                      ? "border-[#7fa67a]/70 bg-[#7fa67a]/15 text-[#f4f4f5]"
                      : "border-white/[0.08] bg-white/[0.02] text-[#a1a1aa] hover:border-white/20"
                  }`}
                >
                  {STORAGE_PROFILES[key].label.split(" ")[0]}
                </button>
              ))}
            </div>
            <p className="mt-2 text-[11px] text-[#686c75]">
              {STORAGE_PROFILES[storage].hint}
            </p>
          </div>

          {/* Sliders */}
          <div className="space-y-4">
            <label className="block">
              <span className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#a1a1aa]">
                <span>Storage Horizon</span>
                <span className="text-[#f4f4f5]">{days} Days</span>
              </span>
              <input
                type="range"
                min={7}
                max={90}
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="studio-slider"
              />
            </label>

            <label className="block">
              <span className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#a1a1aa]">
                <span className="inline-flex items-center gap-1.5">
                  <Thermometer className="h-3 w-3 text-[#c8a97e]" aria-hidden="true" />
                  Ambient Temp (Open-Meteo)
                </span>
                <span className="text-[#f4f4f5]">{temp}°C</span>
              </span>
              <input
                type="range"
                min={14}
                max={42}
                value={temp}
                onChange={(e) => setTemp(Number(e.target.value))}
                className="studio-slider"
              />
            </label>

            <label className="block">
              <span className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#a1a1aa]">
                <span className="inline-flex items-center gap-1.5">
                  <CloudRain className="h-3 w-3 text-[#5b8def]" aria-hidden="true" />
                  Relative Humidity
                </span>
                <span className="text-[#f4f4f5]">{humidity}%</span>
              </span>
              <input
                type="range"
                min={35}
                max={92}
                value={humidity}
                onChange={(e) => setHumidity(Number(e.target.value))}
                className="studio-slider"
              />
            </label>

            <label className="block">
              <span className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#a1a1aa]">
                <span className="inline-flex items-center gap-1.5">
                  <TrendingUp className="h-3 w-3 text-[#7fa67a]" aria-hidden="true" />
                  Assumed Market Shift
                </span>
                <span className="text-[#f4f4f5]">
                  {priceShift >= 0 ? `+${priceShift}%` : `${priceShift}%`}
                </span>
              </span>
              <input
                type="range"
                min={-25}
                max={50}
                value={priceShift}
                onChange={(e) => setPriceShift(Number(e.target.value))}
                className="studio-slider"
              />
            </label>
          </div>
        </div>

        {/* Visualization Column */}
        <div className="flex flex-col justify-between gap-5 lg:col-span-7">
          {/* Scenario Output Strip */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-white/[0.08] bg-[#0c110d] p-3.5">
              <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#686c75]">
                Retained Lot
              </div>
              <div className="mt-1 font-display text-xl font-medium text-[#f4f4f5] sm:text-2xl">
                {model.retainedPct.toFixed(0)}%
              </div>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-[#0c110d] p-3.5">
              <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#686c75]">
                Net Value vs Day 0
              </div>
              <div
                className={`mt-1 font-display text-xl font-medium sm:text-2xl ${
                  model.deltaPct >= 0 ? "text-[#9bc196]" : "text-[#e0897b]"
                }`}
              >
                {model.deltaPct >= 0 ? `+${model.deltaPct.toFixed(0)}%` : `${model.deltaPct.toFixed(0)}%`}
              </div>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-[#0c110d] p-3.5">
              <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#686c75]">
                Signal
              </div>
              <div className="mt-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#d6dce5]">
                {model.deltaPct > 3
                  ? "Favor Storage"
                  : model.deltaPct < -3
                  ? "Favor Sale"
                  : "Near Break-Even"}
              </div>
            </div>
          </div>

          {/* Relative Curves SVG Chart */}
          <div className="rounded-xl border border-white/[0.08] bg-[#060807] p-4">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#a1a1aa]">
              <span>Relative Trajectory (Day 0 Index = 100)</span>
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#7fa67a]" />
                  Net Value
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#c8a97e]" />
                  Weight Kept
                </span>
              </div>
            </div>

            <svg
              viewBox={`0 0 ${w} ${h}`}
              className="h-auto w-full"
              role="img"
              aria-label="Illustrative storage net value and retained weight trajectory chart"
            >
              {/* Grid lines */}
              {[60, 80, 100, 120].map((v) => (
                <g key={v}>
                  <line
                    x1={padX}
                    y1={toY(v)}
                    x2={w - padX}
                    y2={toY(v)}
                    stroke={
                      v === 100
                        ? "rgba(255,255,255,0.22)"
                        : "rgba(255,255,255,0.06)"
                    }
                    strokeDasharray={v === 100 ? "4 5" : undefined}
                  />
                  <text
                    x={padX - 6}
                    y={toY(v) + 3}
                    textAnchor="end"
                    fill="#686c75"
                    fontSize="9"
                    fontFamily="monospace"
                  >
                    {v}
                  </text>
                </g>
              ))}

              {/* Immediate Sale reference label */}
              <text
                x={w - padX}
                y={baselineY - 5}
                textAnchor="end"
                fill="#888e99"
                fontSize="8.5"
                fontFamily="monospace"
              >
                Sell Day 0
              </text>

              {/* Retained Weight curve */}
              <polyline
                fill="none"
                stroke="#c8a97e"
                strokeWidth="2"
                strokeOpacity="0.85"
                points={retainedLine}
              />

              {/* Net Value curve */}
              <polyline
                fill="none"
                stroke="#7fa67a"
                strokeWidth="2.4"
                points={valueLine}
              />

              {/* X-axis ticks */}
              <text
                x={padX}
                y={h - 4}
                textAnchor="start"
                fill="#686c75"
                fontSize="9"
                fontFamily="monospace"
              >
                Day 0
              </text>
              <text
                x={w - padX}
                y={h - 4}
                textAnchor="end"
                fill="#686c75"
                fontSize="9"
                fontFamily="monospace"
              >
                Day {days}
              </text>
            </svg>
          </div>

          {/* Loss Attribution Factor Split */}
          <div className="rounded-xl border border-white/[0.08] bg-[#0c110d] p-4">
            <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#a1a1aa]">
              Projected Loss Driver Attribution
            </div>
            <div className="flex h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
              {model.attribution.map((a) => (
                <div
                  key={a.label}
                  className="h-full transition-all duration-300"
                  style={{ width: `${a.share}%`, backgroundColor: a.color }}
                />
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[10px] text-[#a1a1aa]">
              {model.attribution.map((a) => (
                <span key={a.label} className="inline-flex items-center gap-1.5">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: a.color }}
                  />
                  {a.label}: <span className="text-[#f4f4f5]">{a.share}%</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
