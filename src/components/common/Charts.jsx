import React, { useState } from 'react'

export function AreaTrendChart({ data, height = 240, title = "Growth & Revenue Trajectory" }) {
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const [range, setRange] = useState('12M')

  const width = 640
  const paddingX = 40
  const paddingY = 30
  
  const values = data.map(d => d.value)
  const maxVal = Math.max(...values, 45000)
  const minVal = 10000

  const getX = (index) => paddingX + (index / (data.length - 1)) * (width - paddingX * 2)
  const getY = (value) => height - paddingY - ((value - minVal) / (maxVal - minVal)) * (height - paddingY * 2)

  const points = data.map((d, i) => `${getX(i)},${getY(d.value)}`).join(' ')
  const areaPath = `${points} L ${getX(data.length - 1)},${height - paddingY} L ${getX(0)},${height - paddingY} Z`

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-soft">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse"></span>
            <h3 className="font-bold text-slate-800 text-base">{title}</h3>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">Real-time aggregate performance index</p>
        </div>

        {/* Time filters */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-semibold text-slate-600">
          {['7D', '30D', '90D', '12M'].map((tab) => (
            <button
              key={tab}
              onClick={() => setRange(tab)}
              className={`px-3 py-1 rounded-lg transition-all ${
                range === tab ? 'bg-white text-blue-600 shadow-sm font-bold' : 'hover:text-slate-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* SVG Chart */}
      <div className="relative w-full overflow-hidden">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible">
          <defs>
            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.35" />
              <stop offset="60%" stopColor="#93c5fd" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#eff6ff" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {[0, 1, 2, 3].map((lvl) => {
            const y = paddingY + (lvl / 3) * (height - paddingY * 2)
            const labelVal = Math.round(maxVal - (lvl / 3) * (maxVal - minVal))
            return (
              <g key={lvl}>
                <line
                  x1={paddingX}
                  y1={y}
                  x2={width - paddingX}
                  y2={y}
                  stroke="#e2e8f0"
                  strokeDasharray="4 4"
                  strokeWidth="1"
                />
                <text x={paddingX - 10} y={y + 3} textAnchor="end" fontSize="10" fill="#94a3b8" fontFamily="sans-serif">
                  ${(labelVal / 1000).toFixed(0)}k
                </text>
              </g>
            )
          })}

          {/* Fill Area */}
          <path d={`M ${areaPath}`} fill="url(#areaGradient)" />

          {/* Stroke Line */}
          <polyline
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={points}
          />

          {/* Data Points */}
          {data.map((d, i) => {
            const cx = getX(i)
            const cy = getY(d.value)
            const isHovered = hoveredIndex === i
            return (
              <g key={i} className="cursor-pointer" onMouseEnter={() => setHoveredIndex(i)} onMouseLeave={() => setHoveredIndex(null)}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={isHovered ? 7 : 4}
                  fill={isHovered ? "#2563eb" : "#ffffff"}
                  stroke="#2563eb"
                  strokeWidth={isHovered ? 3 : 2.5}
                  className="transition-all duration-200"
                />
                {/* X-axis labels */}
                <text x={cx} y={height - 8} textAnchor="middle" fontSize="10" fill="#64748b" fontWeight={isHovered ? "bold" : "normal"}>
                  {d.label}
                </text>
              </g>
            )
          })}
        </svg>

        {/* Hover Tooltip Popup */}
        {hoveredIndex !== null && (
          <div 
            className="absolute -top-2 bg-slate-900 text-white text-xs px-3 py-1.5 rounded-lg shadow-lg pointer-events-none transform -translate-x-1/2 flex items-center gap-1.5"
            style={{ left: `${(getX(hoveredIndex) / width) * 100}%` }}
          >
            <span className="font-semibold">{data[hoveredIndex].label}:</span>
            <span className="text-emerald-400 font-mono font-bold">${data[hoveredIndex].value.toLocaleString()}</span>
          </div>
        )}
      </div>
    </div>
  )
}

export function DonutChart({ items, size = 180, totalPercentage = 74, title = "Traffic & Resource Allocation" }) {
  const strokeWidth = 22
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  
  let accumulatedPercent = 0
  const segments = items.map(item => {
    const strokeDasharray = `${(item.percentage / 100) * circumference} ${circumference}`
    const strokeDashoffset = -((accumulatedPercent / 100) * circumference)
    accumulatedPercent += item.percentage
    return { ...item, strokeDasharray, strokeDashoffset }
  })

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-soft flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-bold text-slate-800 text-sm">{title}</h4>
        <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full font-medium">Auto-synced</span>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-6 my-auto">
        {/* Circular Donut Graphic */}
        <div className="relative flex items-center justify-center select-none" style={{ width: size, height: size }}>
          <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="transform -rotate-90">
            {/* Background ring */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="transparent"
              stroke="#f1f5f9"
              strokeWidth={strokeWidth}
            />
            {/* Segments */}
            {segments.map((seg, idx) => (
              <circle
                key={idx}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="transparent"
                stroke={seg.color}
                strokeWidth={strokeWidth}
                strokeDasharray={seg.strokeDasharray}
                strokeDashoffset={seg.strokeDashoffset}
                strokeLinecap="round"
                className="transition-all duration-500 hover:opacity-80"
              />
            ))}
          </svg>

          {/* Center Label */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-2xl font-black text-slate-800 tracking-tight">{totalPercentage}%</span>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Achieved</span>
          </div>
        </div>

        {/* Legend Breakdown items */}
        <div className="flex-1 w-full space-y-3">
          {items.map((item, idx) => (
            <div key={idx} className={`p-2.5 rounded-xl border ${item.border} ${item.lightBg} flex items-center justify-between transition-all hover:scale-[1.01]`}>
              <div className="flex items-center gap-2.5">
                <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <div>
                  <div className="text-xs font-bold text-slate-800">{item.name}</div>
                  <div className="text-[10px] text-slate-500">{item.amount}</div>
                </div>
              </div>
              <div className={`text-xs font-bold ${item.text}`}>{item.percentage}%</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function SpeedometerGauge({ value = 85, maxValue = 100, title = "System Performance Efficiency" }) {
  const percentage = Math.min(Math.max(value / maxValue, 0), 1)
  const angle = -180 + percentage * 180

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-soft">
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-bold text-slate-800 text-sm">{title}</h4>
        <span className="text-xs font-bold bg-emerald-100 text-emerald-700 px-2.5 py-0.5 rounded-full">Optimal</span>
      </div>

      <div className="relative flex flex-col items-center justify-center pt-4">
        {/* Semi-circle Gauge SVG */}
        <svg width="220" height="120" viewBox="0 0 220 120" className="overflow-visible">
          <defs>
            <linearGradient id="gaugeGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="50%" stopColor="#10b981" />
              <stop offset="85%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#f43f5e" />
            </linearGradient>
          </defs>

          {/* Background Track */}
          <path
            d="M 20 110 A 90 90 0 0 1 200 110"
            fill="none"
            stroke="#f1f5f9"
            strokeWidth="18"
            strokeLinecap="round"
          />

          {/* Colored Active Arc */}
          <path
            d="M 20 110 A 90 90 0 0 1 200 110"
            fill="none"
            stroke="url(#gaugeGradient)"
            strokeWidth="18"
            strokeLinecap="round"
            strokeDasharray="283"
            strokeDashoffset={283 * (1 - percentage)}
            className="transition-all duration-1000 ease-out"
          />

          {/* Dial Center Pivot */}
          <circle cx="110" cy="110" r="10" fill="#1e293b" />
          <circle cx="110" cy="110" r="4" fill="#ffffff" />

          {/* Needle Pointer */}
          <g transform={`rotate(${angle} 110 110)`} className="transition-transform duration-1000 ease-out">
            <line x1="110" y1="110" x2="35" y2="110" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
            <polygon points="35,108 25,110 35,112" fill="#1e293b" />
          </g>
        </svg>

        {/* Value readout */}
        <div className="mt-2 text-center">
          <div className="text-3xl font-black text-slate-900 tracking-tight">{value}%</div>
          <p className="text-xs text-slate-500 font-medium">Cluster throughput index</p>
        </div>

        {/* Multi-tier horizontal breakdown bars */}
        <div className="w-full mt-6 space-y-2.5">
          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
              <span>Memory Utilization</span>
              <span className="text-purple-600 font-bold">68%</span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-purple-500 rounded-full" style={{ width: '68%' }} />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
              <span>CPU Core Allocation</span>
              <span className="text-teal-600 font-bold">42%</span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-teal-500 rounded-full" style={{ width: '42%' }} />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
              <span>Disk I/O Queue</span>
              <span className="text-amber-600 font-bold">55%</span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-amber-500 rounded-full" style={{ width: '55%' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
