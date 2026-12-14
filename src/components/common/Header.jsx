import React, { useState } from 'react'
import { Search, Bell, Sparkles, CheckCircle2, ChevronDown, Compass, LogOut } from 'lucide-react'
import { NAVIGATION_ITEMS } from './Sidebar'

export default function Header({ currentView, setCurrentView, onLogout }) {
  const [showNotifications, setShowNotifications] = useState(false)
  const currentItem = NAVIGATION_ITEMS.find(item => item.id === currentView) || NAVIGATION_ITEMS[0]

  return (
    <header className="bg-white border-b border-slate-200/90 px-6 py-3.5 flex items-center justify-between gap-4 sticky top-0 z-10 select-none shadow-sm">
      {/* View Title & Breadcrumbs */}
      <div className="flex items-center gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-400">PrepAI /</span>
            <span className="text-xs font-bold text-blue-600">Workspace</span>
          </div>
          <h2 className="text-base font-extrabold text-slate-800 tracking-tight">{currentItem.label}</h2>
        </div>
      </div>

      {/* Center Search Bar */}
      <div className="hidden md:flex items-center flex-1 max-w-md mx-4">
        <div className="relative w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 transform -translate-y-1/2" />
          <input 
            type="text"
            placeholder="Search test papers, questions, topics... (Ctrl+K)"
            className="w-full pl-10 pr-4 py-2 bg-slate-50 hover:bg-slate-100/80 focus:bg-white text-xs text-slate-800 placeholder-slate-400 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2.5">
        {/* Quick View Switcher Dropdown */}
        <div className="relative group">
          <button className="flex items-center gap-2 px-3 py-2 bg-slate-100 hover:bg-slate-200/80 rounded-xl text-xs font-bold text-slate-700 transition-colors">
            <Compass className="w-4 h-4 text-blue-600" />
            <span className="hidden sm:inline">Jump to View</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>
          
          <div className="absolute right-0 mt-1 w-56 bg-white border border-slate-200 rounded-2xl shadow-card p-2 hidden group-hover:block transition-all z-30">
            <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100">
              Go to page
            </div>
            {NAVIGATION_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                  currentView === item.id ? 'bg-blue-50 text-blue-600' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span>{item.label}</span>
                {currentView === item.id && <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />}
              </button>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors relative"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white"></span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-2xl shadow-card p-4 z-30">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-800">PrepAI Notifications (2 unread)</span>
                <span className="text-[11px] text-blue-600 hover:underline cursor-pointer">Mark all read</span>
              </div>
              <div className="py-2 space-y-2.5">
                <div className="p-2 rounded-xl bg-blue-50/60 border border-blue-100 text-xs">
                  <div className="font-bold text-blue-900">New Assessment Generated</div>
                  <div className="text-slate-600 text-[11px]">25 questions created from Operating Systems textbook.</div>
                </div>
                <div className="p-2 rounded-xl bg-emerald-50/60 border border-emerald-100 text-xs">
                  <div className="font-bold text-emerald-900">Cohort Diagnostics Updated</div>
                  <div className="text-slate-600 text-[11px]">Exam preparedness reached 85% target threshold.</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Header Log Out */}
        <button
          onClick={onLogout}
          className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
          title="Log Out"
        >
          <LogOut className="w-4 h-4" />
        </button>

      </div>
    </header>
  )
}
