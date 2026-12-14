import React, { useState, useEffect } from 'react'
import { SpeedometerGauge } from '../common/Charts'
import { fetchDiagnostics, runDiagnosticsAudit } from '../../api/client'
import { 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  BookOpen, 
  Sparkles, 
  RefreshCw, 
  GraduationCap,
  Award,
  Clock,
  Check
} from 'lucide-react'

export default function DiagnosticsView() {
  const [isRunningAudit, setIsRunningAudit] = useState(false)
  const [diagData, setDiagData] = useState({
    studentReadinessScore: 85,
    avgCompletionTimeMin: 34,
    accuracyRate: 88.2,
    passRatePercent: 94.6,
    conceptualClarity: 78,
    problemSolving: 82,
    timeEfficiency: 68,
    topics: [
      { name: 'Machine Learning', score: '92%', status: 'Mastered', count: '14 tests', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
      { name: 'Data Structures', score: '86%', status: 'Proficient', count: '18 tests', color: 'text-teal-700 bg-teal-50 border-teal-200' },
      { name: 'Operating Systems', score: '64%', status: 'Needs Review', count: '10 tests', color: 'text-amber-800 bg-amber-50 border-amber-200' },
      { name: 'Database Systems', score: '89%', status: 'Mastered', count: '12 tests', color: 'text-blue-700 bg-blue-50 border-blue-200' },
      { name: 'Computer Networks', score: '72%', status: 'Proficient', count: '9 tests', color: 'text-purple-700 bg-purple-50 border-purple-200' },
      { name: 'Software Engineering', score: '95%', status: 'Mastered', count: '16 tests', color: 'text-rose-700 bg-rose-50 border-rose-200' },
    ],
    events: [
      { id: 'ev-1', time: '17:20:14', level: 'AI_GEN', message: 'PrepAI NLP parser extracted 25 questions from Deep_Learning_Ch4.pdf.' },
      { id: 'ev-2', time: '16:55:02', level: 'SUBMIT', message: 'Cohort CS-301 submitted Operating Systems Midterm. Class average: 79.2%.' },
      { id: 'ev-3', time: '16:10:48', level: 'EXPORT', message: 'Test TEST-1082 exported to formatted printable PDF with answer rubric.' },
    ]
  })

  useEffect(() => {
    fetchDiagnostics()
      .then(data => {
        if (data) setDiagData(prev => ({ ...prev, ...data }))
      })
      .catch(err => console.log('Using default diagnostics', err))
  }, [])

  const handleRunAudit = async () => {
    setIsRunningAudit(true)
    try {
      const res = await runDiagnosticsAudit()
      if (res && res.diagnostics) {
        setDiagData(res.diagnostics)
      } else if (res && res.events) {
        setDiagData(prev => ({ ...prev, events: res.events }))
      }
    } catch (err) {
      console.log('Audit fallback', err)
    } finally {
      setIsRunningAudit(false)
    }
  }

  const readiness = diagData?.studentReadinessScore ?? 85
  const topicsList = diagData?.topics || []
  const eventsList = diagData?.events || []

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-teal-700 via-teal-600 to-cyan-700 rounded-2xl p-6 text-white shadow-card flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-white text-xs font-bold backdrop-blur-sm">
              Student Competency Profiler
            </span>
            <span className="text-teal-100 text-xs font-semibold">Real-Time Cohort Diagnostics</span>
          </div>
          <h2 className="text-2xl font-black tracking-tight">Academic Readiness & Skill Gap Diagnostics</h2>
          <p className="text-teal-100 text-xs max-w-xl">
            PrepAI evaluates student submission response times, question difficulty discrimination index, and Bloom's cognitive domain mastery.
          </p>
        </div>

        <button 
          onClick={handleRunAudit}
          disabled={isRunningAudit}
          className="flex items-center gap-2 px-4 py-2.5 bg-white text-teal-800 hover:bg-teal-50 rounded-xl text-xs font-bold shadow-md transition-all shrink-0 disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${isRunningAudit ? 'animate-spin' : ''}`} />
          <span>{isRunningAudit ? 'Running Diagnostic Audit...' : 'Audit Cohort Readiness'}</span>
        </button>
      </div>

      {/* Speedometer Gauge & Core Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Readiness Speedometer Gauge */}
        <div className="lg:col-span-5 bg-[#FFF1F2] border-2 border-rose-200/90 rounded-2xl p-6 shadow-sm flex flex-col items-center justify-center text-center">
          <div className="flex items-center justify-between w-full mb-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-rose-800">Exam Preparedness Dial</span>
            <span className="text-[10px] font-bold bg-rose-200/80 text-rose-900 px-2 py-0.5 rounded-full">
              Target &gt;80%
            </span>
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Overall Cohort Readiness</span>
          <SpeedometerGauge score={readiness} label="Exam Preparedness" />
          <div className="mt-4 flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5 text-rose-700 font-bold">
              <Check className="w-4 h-4" />
              <span>Target Met: {readiness}%</span>
            </div>
            <span className="text-rose-300">|</span>
            <div className="flex items-center gap-1.5 text-rose-800">
              <Clock className="w-4 h-4" />
              <span>Avg Time: {diagData.avgCompletionTimeMin || 34}m</span>
            </div>
          </div>
        </div>

        {/* Competency Metric Cards */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-teal-50 border border-teal-200 flex flex-col justify-between">
            <span className="text-xs font-bold text-teal-800 uppercase">Accuracy Rate</span>
            <div className="text-3xl font-black text-teal-950 my-2">{diagData.accuracyRate ?? 88.2}%</div>
            <span className="text-xs text-teal-700">Across 1,480 assessments</span>
          </div>

          <div className="p-5 rounded-2xl bg-blue-50 border border-blue-200 flex flex-col justify-between">
            <span className="text-xs font-bold text-blue-800 uppercase">Pass Rate</span>
            <div className="text-3xl font-black text-blue-950 my-2">{diagData.passRatePercent ?? 94.6}%</div>
            <span className="text-xs text-blue-700">Above 65% threshold</span>
          </div>

          <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col justify-between">
            <span className="text-xs font-bold text-amber-800 uppercase">Conceptual Clarity</span>
            <div className="text-3xl font-black text-amber-950 my-2">{diagData.conceptualClarity ?? 78}%</div>
            <span className="text-xs text-amber-700">Bloom's Analysis level</span>
          </div>
        </div>

      </div>

      {/* Latest Completed Test Banner (if user has taken a test) */}
      {diagData.latestAttempt && (
        <div className="p-5 rounded-2xl bg-white border-2 border-teal-200/90 shadow-soft flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center font-black shrink-0">
              <CheckCircle2 className="w-6 h-6 text-teal-700" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black text-slate-900">{diagData.latestAttempt.testTitle}</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-100 text-teal-800 border border-teal-200">
                  Latest Assessment
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Submitted {new Date(diagData.latestAttempt.submittedAt).toLocaleTimeString()} • {diagData.latestAttempt.subject} • {diagData.latestAttempt.correctCount} / {diagData.latestAttempt.results?.length || 0} Correct
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <div className="text-right">
              <div className="text-xl font-black text-teal-900">{diagData.latestAttempt.percentage}%</div>
              <div className="text-[10px] font-bold text-slate-400">{diagData.latestAttempt.marksObtained} / {diagData.latestAttempt.totalMarks} Marks</div>
            </div>
          </div>
        </div>
      )}

      {/* Topic Mastery Grid */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-soft">
        <h3 className="font-bold text-slate-800 text-sm mb-4">Curriculum Topic Mastery & Weak Spot Detection</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {topicsList.map((t, idx) => (
            <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-900">{t.name}</p>
                <p className="text-[11px] text-slate-500">{t.count}</p>
              </div>
              <div className="text-right">
                <span className="text-sm font-black text-slate-800">{t.score}</span>
                <span className={`block text-[10px] font-bold px-2 py-0.5 rounded-full border mt-1 ${t.color}`}>
                  {t.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Diagnostic Live Log Stream */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-soft">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-4 h-4 text-teal-600" />
          <h3 className="font-bold text-slate-800 text-sm">Real-Time PrepAI Evaluation Log</h3>
        </div>
        <div className="space-y-2">
          {eventsList.map(ev => (
            <div key={ev.id} className="flex items-center gap-3 text-xs p-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="font-mono text-[11px] text-slate-500">{ev.time}</span>
              <span className="px-2 py-0.5 rounded font-bold text-[10px] bg-teal-100 text-teal-800">{ev.level}</span>
              <span className="text-slate-700 font-medium">{ev.message}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}
