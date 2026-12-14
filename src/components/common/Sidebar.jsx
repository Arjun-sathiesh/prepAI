import React from 'react'
import { 
  LayoutDashboard, 
  Wand2, 
  FileText, 
  Activity, 
  Target, 
  CalendarDays, 
  GraduationCap,
  PanelLeftClose,
  PanelLeftOpen,
  LogOut
} from 'lucide-react'

export const NAVIGATION_ITEMS = [
  { id: 'overview', label: '1. Educator Dashboard', icon: LayoutDashboard },
  { id: 'generator', label: '2. AI Test Generator', icon: Wand2 },
  { id: 'repository', label: '3. Assessments Bank', icon: FileText },
  { id: 'diagnostics', label: '4. Student Diagnostics', icon: Activity },
  { id: 'milestones', label: '5. Curriculum Goals', icon: Target },
  { id: 'calendar', label: '6. Exam Schedule', icon: CalendarDays },
]

export default function Sidebar({ currentView, setCurrentView, collapsed, setCollapsed, onLogout, user }) {
  return (
    <aside 
      className={`bg-white border-r border-slate-200 transition-all duration-300 flex flex-col justify-between shrink-0 select-none z-20 ${
        collapsed ? 'w-20' : 'w-72'
      }`}
    >
      <div>
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          {!collapsed ? (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-rose-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h1 className="font-black text-slate-900 text-lg tracking-tight leading-tight">PrepAI</h1>
                <p className="text-[11px] font-semibold text-rose-600 uppercase tracking-wider">AI Assessment Suite</p>
              </div>
            </div>
          ) : (
            <div className="w-10 h-10 mx-auto rounded-2xl bg-gradient-to-tr from-blue-600 to-rose-500 flex items-center justify-center text-white shadow-md">
              <GraduationCap className="w-6 h-6" />
            </div>
          )}

          <button 
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <PanelLeftOpen className="w-5 h-5" /> : <PanelLeftClose className="w-5 h-5" />}
          </button>
        </div>

        {/* Section title */}
        {!collapsed && (
          <div className="px-6 pt-5 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Navigation
          </div>
        )}

        {/* Nav Items */}
        <nav className="p-3 space-y-1.5">
          {NAVIGATION_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = currentView === item.id
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-left transition-all group ${
                  isActive 
                    ? 'bg-blue-50 text-blue-700 font-bold shadow-sm shadow-blue-500/10 border border-blue-200' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium'
                }`}
                title={collapsed ? item.label : undefined}
              >
                <div className={`p-1.5 rounded-lg transition-colors ${
                  isActive ? 'bg-blue-600 text-white' : 'text-slate-400 group-hover:text-blue-600 group-hover:bg-blue-50'
                }`}>
                  <Icon className="w-4 h-4 shrink-0" />
                </div>

                {!collapsed && (
                  <div className="flex-1 min-w-0">
                    <div className="text-sm truncate">{item.label}</div>
                  </div>
                )}
              </button>
            )
          })}
        </nav>
      </div>

      {/* User Profile Footer + Log Out Button */}
      <div className="p-3 border-t border-slate-100 space-y-2">
        <div className={`p-2 rounded-xl bg-slate-50 border border-slate-200/60 flex items-center ${collapsed ? 'justify-center' : 'gap-3'}`}>
          <div className="relative shrink-0">
            <img 
              src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop'} 
              alt={user?.name || 'User'} 
              className="w-9 h-9 rounded-full object-cover ring-2 ring-white shadow-sm"
            />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white"></span>
          </div>

          {!collapsed && (
            <div className="flex-1 min-w-0">
              <div className="text-xs font-bold text-slate-800 truncate">{user?.name}</div>
              <div className="text-[11px] text-slate-500 truncate">{user?.role} • {user?.credits} Credits</div>
            </div>
          )}
        </div>

        {/* Log Out Button */}
        <button
          onClick={onLogout}
          className={`w-full flex items-center gap-2 p-2 rounded-xl text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-200 text-xs font-bold transition-all ${
            collapsed ? 'justify-center' : 'px-3'
          }`}
          title="Sign Out / Back to Login"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {!collapsed && <span>Log Out</span>}
        </button>
      </div>
    </aside>
  )
}
