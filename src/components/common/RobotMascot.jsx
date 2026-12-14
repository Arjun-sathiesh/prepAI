import React from 'react'

export default function RobotMascot({ size = 180, className = "" }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Decorative Aura / Glow */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-blue-400/20 via-pink-400/20 to-teal-400/20 rounded-full blur-2xl animate-pulse-glow pointer-events-none" />

      {/* SVG Robot Illustration */}
      <svg 
        width={size} 
        height={size * 1.2} 
        viewBox="0 0 200 240" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="relative drop-shadow-xl select-none"
      >
        {/* Antenna */}
        <line x1="100" y1="40" x2="100" y2="18" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" />
        <circle cx="100" cy="14" r="8" fill="#f43f5e" className="animate-ping" style={{ animationDuration: '2s' }} />
        <circle cx="100" cy="14" r="7" fill="#f43f5e" />
        <circle cx="100" cy="14" r="3" fill="#ffffff" />

        {/* Head Outer */}
        <rect x="52" y="38" width="96" height="72" rx="20" fill="#1e293b" stroke="#3b82f6" strokeWidth="4" />
        
        {/* Screen Bezel & Face */}
        <rect x="62" y="48" width="76" height="52" rx="14" fill="#0f172a" />
        
        {/* Glowing Digital Eyes */}
        <g className="animate-pulse" style={{ animationDuration: '3s' }}>
          <rect x="74" y="62" width="16" height="14" rx="4" fill="#38bdf8" />
          <rect x="110" y="62" width="16" height="14" rx="4" fill="#38bdf8" />
          {/* Eye Sparkles */}
          <circle cx="78" cy="66" r="2" fill="#ffffff" />
          <circle cx="114" cy="66" r="2" fill="#ffffff" />
        </g>
        
        {/* Friendly Screen Smile */}
        <path d="M86 86C90 90 110 90 114 86" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />

        {/* Neck connector */}
        <rect x="88" y="110" width="24" height="10" rx="3" fill="#64748b" />

        {/* Torso */}
        <rect x="50" y="120" width="100" height="74" rx="22" fill="#ffffff" stroke="#cbd5e1" strokeWidth="3.5" />
        
        {/* Center Chest Orb / Power Core */}
        <circle cx="100" cy="154" r="20" fill="#eff6ff" stroke="#3b82f6" strokeWidth="3" />
        <circle cx="100" cy="154" r="12" fill="#3b82f6" />
        <circle cx="100" cy="154" r="5" fill="#ffffff" />
        
        {/* Small chest indicator gauges */}
        <rect x="68" y="180" width="18" height="4" rx="2" fill="#10b981" />
        <rect x="90" y="180" width="20" height="4" rx="2" fill="#f59e0b" />
        <rect x="114" y="180" width="18" height="4" rx="2" fill="#f43f5e" />

        {/* Arms */}
        {/* Left Arm (Waving) */}
        <path d="M50 135C35 130 24 115 22 96C21 88 32 86 35 94C37 106 44 116 52 120" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" />
        <circle cx="22" cy="92" r="7" fill="#f43f5e" />

        {/* Right Arm */}
        <path d="M150 135C165 142 176 155 178 174C179 182 168 184 165 176C163 164 156 154 148 148" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" />
        <circle cx="178" cy="178" r="7" fill="#10b981" />

        {/* Legs / Pedestal */}
        <rect x="74" y="194" width="18" height="26" rx="6" fill="#1e293b" />
        <rect x="108" y="194" width="18" height="26" rx="6" fill="#1e293b" />
        
        {/* Feet / Thruster Pads */}
        <rect x="68" y="218" width="30" height="10" rx="5" fill="#3b82f6" />
        <rect x="102" y="218" width="30" height="10" rx="5" fill="#3b82f6" />
      </svg>
    </div>
  )
}
