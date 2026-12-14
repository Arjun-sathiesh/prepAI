import React, { useState } from 'react'
import RobotMascot from '../common/RobotMascot'
import { loginUser } from '../../api/client'
import { 
  ArrowRight, 
  Sparkles, 
  BookOpen, 
  GraduationCap, 
  FileText, 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  Zap, 
  CheckCircle2,
  Award,
  ShieldCheck,
  UserCheck
} from 'lucide-react'

export default function LandingView({ onLoginSuccess }) {
  const [email, setEmail] = useState('sarah.jenkins@university.edu')
  const [password, setPassword] = useState('password123')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const handleLogin = async (loginEmail, loginPassword) => {
    setIsLoading(true)
    setErrorMessage('')
    try {
      const res = await loginUser(loginEmail || email, loginPassword || password)
      if (res && res.token) {
        localStorage.setItem('prepai_token', res.token)
        localStorage.setItem('prepai_user', JSON.stringify(res.user))
        if (onLoginSuccess) {
          onLoginSuccess(res.user)
        }
      }
    } catch (err) {
      console.error('Login error:', err)
      setErrorMessage(err.message || 'Unable to sign in. Is the server running?')
    } finally {
      setIsLoading(false)
    }
  }

  const handleQuickDemoLogin = () => {
    setEmail('sarah.jenkins@university.edu')
    setPassword('password123')
    handleLogin('sarah.jenkins@university.edu', 'password123')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    handleLogin(email, password)
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] relative overflow-hidden flex flex-col justify-between font-sans antialiased text-slate-800">
      
      {/* Ambient Color Glows */}
      {/* 1. Top-Left Soft Blue Radial Glow */}
      <div className="absolute -top-24 -left-24 w-[520px] h-[520px] bg-blue-300/35 rounded-full blur-[110px] pointer-events-none" />
      {/* 2. Center-Right Soft Rose Radial Glow (behind tablet) */}
      <div className="absolute top-1/4 -right-20 w-[500px] h-[500px] bg-rose-300/35 rounded-full blur-[110px] pointer-events-none" />
      
      {/* Top Navbar */}
      <header className="border-b border-slate-200/80 bg-white/80 backdrop-blur-md px-6 py-4 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-rose-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-slate-900 text-lg tracking-tight">PrepAI</span>
              </div>
              <p className="text-[11px] font-semibold text-rose-600 uppercase tracking-wider hidden sm:block">AI Assessment Platform</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              PrepAI Engine Connected (:5000)
            </span>
          </div>
        </div>
      </header>

      {/* Hero Section with AI Mascot (Left) & Tablet Login Mockup (Right) */}
      <main className="max-w-7xl mx-auto px-6 py-10 lg:py-14 w-full flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          
          {/* Left Column: Mascot & Value Proposition */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold shadow-sm">
              <Sparkles className="w-4 h-4 text-rose-600 animate-spin" style={{ animationDuration: '6s' }} />
              <span>AI-Powered Assessment & Exam Generator for Educators</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
              WELCOME TO <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-rose-600">PREPAI</span>
            </h1>

            <p className="text-base text-slate-600 leading-relaxed max-w-xl">
              Turn any syllabus, PDF textbook, lecture video, or topic into calibrated assessment papers in seconds. Sign in to access your educator dashboard and AI question generator.
            </p>

            {/* AI Tutor Robot Mascot Card */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft flex flex-col sm:flex-row items-center gap-6">
              <RobotMascot size={130} />
              <div className="space-y-2 text-center sm:text-left">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  PrepAI Intelligent NLP Engine
                </div>
                <h3 className="font-extrabold text-slate-900 text-base">Adaptive Bloom's Taxonomy Generator</h3>
                <p className="text-xs text-slate-500 max-w-xs">
                  Calibrated question generation: MCQs, True/False, Fill in Blanks, and Descriptive rubrics.
                </p>
              </div>
            </div>

            {/* 3 Capability Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div className="text-xs">
                  <div className="font-bold text-slate-800">PDF & Docx</div>
                  <div className="text-[10px] text-slate-500">Auto extraction</div>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <div className="text-xs">
                  <div className="font-bold text-slate-800">Bloom's Levels</div>
                  <div className="text-[10px] text-slate-500">Difficulty rubric</div>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                  <Zap className="w-4 h-4" />
                </div>
                <div className="text-xs">
                  <div className="font-bold text-slate-800">Live API</div>
                  <div className="text-[10px] text-slate-500">Persistent sync</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Sleek Tablet Mockup with Dedicated Sign-In Form */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-md bg-white rounded-3xl border-2 border-slate-300/80 shadow-2xl p-6 sm:p-8 relative transition-all">
              
              {/* Tablet Camera Mockup Top */}
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-1.5 rounded-full bg-slate-200"></div>
              </div>

              {/* Header inside Tablet */}
              <div className="text-center space-y-1 mb-6">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20 mb-2">
                  <GraduationCap className="w-7 h-7" />
                </div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Sign in to PrepAI</h2>
                <p className="text-xs text-slate-500">Enter your educator credentials to access your dashboard</p>
              </div>

              {/* 1-Click Instant Demo Login Banner (Quick Access) */}
              <div className="mb-5 p-3 rounded-2xl bg-blue-50/90 border border-blue-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold text-blue-900 flex items-center gap-1.5">
                    <UserCheck className="w-3.5 h-3.5 text-blue-600" />
                    Demo Educator Account
                  </span>
                  <span className="text-[10px] font-bold bg-blue-200/70 text-blue-800 px-2 py-0.5 rounded-full">
                    CS Faculty
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleQuickDemoLogin}
                  disabled={isLoading}
                  className="w-full py-2.5 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{isLoading ? 'Authenticating...' : '1-Click Instant Demo Login'}</span>
                </button>
              </div>

              <div className="relative flex items-center justify-center mb-5">
                <div className="border-t border-slate-200 w-full"></div>
                <span className="bg-white px-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider absolute">
                  or sign in manually
                </span>
              </div>

              {/* Manual Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {errorMessage && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                    {errorMessage}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Faculty Email
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 transform -translate-y-1/2" />
                    <input 
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. sarah.jenkins@university.edu"
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-bold text-slate-700">
                      Password
                    </label>
                    <a href="#forgot" onClick={(e) => { e.preventDefault(); alert('Demo password is pre-filled!'); }} className="text-[11px] font-bold text-blue-600 hover:underline">
                      Forgot?
                    </a>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 transform -translate-y-1/2" />
                    <input 
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="p-1 text-slate-400 hover:text-slate-600 absolute right-3 top-1/2 transform -translate-y-1/2"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5"
                    />
                    <span className="text-xs text-slate-600 font-medium">Remember this device</span>
                  </label>
                  <span className="text-[11px] text-slate-400">256-bit encrypted</span>
                </div>

                {/* Primary Rose / Blue CTA button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 bg-gradient-to-r from-rose-500 via-rose-600 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white rounded-xl text-xs font-bold shadow-lg shadow-rose-500/25 transition-all flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
                >
                  <span>{isLoading ? 'Verifying...' : 'Sign In to Dashboard'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <div className="mt-6 pt-4 border-t border-slate-100 text-center">
                <p className="text-[11px] text-slate-500">
                  Protected by PrepAI Academic Security
                </p>
              </div>

            </div>

            {/* Wooden Tablet Stand Mockup under tablet */}
            <div className="w-56 h-3 bg-amber-900/70 rounded-b-xl shadow-md border-t border-amber-950/40 mx-auto" />
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 bg-white/60 py-4 px-6 text-center text-xs text-slate-500">
        <p>© 2026 PrepAI Assessment Technologies. All rights reserved.</p>
      </footer>

    </div>
  )
}
