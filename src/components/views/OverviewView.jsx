import React, { useState, useEffect } from 'react'
import { AreaTrendChart, DonutChart } from '../common/Charts'
import { fetchOverview, fetchRevenueSeries } from '../../api/client'
import { 
  FileText, 
  Users, 
  CheckCircle2, 
  ArrowUpRight, 
  Download, 
  Plus, 
  Sparkles,
  BookOpen,
  GraduationCap
} from 'lucide-react'

export default function OverviewView({ onNavigateToGenerator, user }) {
  const [overviewData, setOverviewData] = useState({
    testsGenerated: 1480,
    activeStudents: 3420,
    averageScorePercent: 78.4,
    questionsInBank: 4850,
    donutData: [
      { name: 'Multiple Choice (MCQ)', percentage: 45, amount: '2,180 Qs', color: '#f43f5e', bg: 'bg-rose-500', lightBg: 'bg-rose-50', text: 'text-rose-600', border: 'border-rose-200' },
      { name: 'True / False', percentage: 28, amount: '1,350 Qs', color: '#10b981', bg: 'bg-emerald-500', lightBg: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-200' },
      { name: 'Short Descriptive', percentage: 15, amount: '730 Qs', color: '#f59e0b', bg: 'bg-amber-500', lightBg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-200' },
      { name: 'Fill in the Blanks', percentage: 12, amount: '590 Qs', color: '#3b82f6', bg: 'bg-blue-500', lightBg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-200' }
    ]
  })
  const [seriesData, setSeriesData] = useState([
    { label: 'Jan', value: 72, target: 70 },
    { label: 'Feb', value: 74, target: 72 },
    { label: 'Mar', value: 76, target: 74 },
    { label: 'Apr', value: 75, target: 75 },
    { label: 'May', value: 79, target: 76 },
    { label: 'Jun', value: 81, target: 78 },
    { label: 'Jul', value: 82, target: 80 },
    { label: 'Aug', value: 84, target: 81 },
    { label: 'Sep', value: 86, target: 82 },
    { label: 'Oct', value: 88, target: 84 },
    { label: 'Nov', value: 89, target: 85 },
    { label: 'Dec', value: 92, target: 86 },
  ])
  const [selectedRange, setSelectedRange] = useState('12M')

  useEffect(() => {
    fetchOverview()
      .then(data => {
        if (data) {
          setOverviewData(prev => ({ ...prev, ...data }))
        }
      })
      .catch(err => console.log('Using default overview', err))

    fetchRevenueSeries(selectedRange)
      .then(series => {
        if (series && Array.isArray(series)) setSeriesData(series)
      })
      .catch(err => console.log('Using default series', err))
  }, [selectedRange])

  const handleRangeChange = (range) => {
    setSelectedRange(range)
  }

  const testsCount = overviewData?.testsGenerated ?? 1480
  const studentsCount = overviewData?.activeStudents ?? 3420
  const avgScore = overviewData?.averageScorePercent ?? 78.4
  const bankCount = overviewData?.questionsInBank ?? 4850
  const donutItems = overviewData?.donutData || []

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      
      {/* Top Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 rounded-2xl p-6 text-white shadow-card flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-white text-xs font-bold backdrop-blur-sm">
              PrepAI Assessment Dashboard
            </span>
            <span className="text-blue-100 text-xs font-semibold">AI Question Engine Active</span>
          </div>
          <h2 className="text-2xl font-black tracking-tight">Educator Performance & Assessment Hub</h2>
          <p className="text-blue-100 text-xs max-w-xl">
            Welcome back, {user?.name || 'Educator'}. Your cohort test completion rate is up +18.4% this semester with 4,850 calibrated questions in your bank.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button 
            onClick={onNavigateToGenerator}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-white text-blue-700 hover:bg-blue-50 rounded-xl text-xs font-bold shadow-md transition-all hover:scale-[1.02]"
          >
            <Plus className="w-4 h-4" />
            <span>Generate New Test</span>
          </button>
          <button 
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3.5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold border border-white/20 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export Report</span>
          </button>
        </div>
      </div>

      {/* 4 Pastel Stat Cards (Pastel Palette) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Rose Card (Tests Generated) */}
        <div className="p-5 rounded-2xl bg-rose-50 border border-rose-200/90 shadow-soft transition-all hover:scale-[1.01]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-700">Tests Generated</span>
            <div className="w-8 h-8 rounded-xl bg-rose-500 text-white flex items-center justify-center shadow-sm">
              <FileText className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-rose-950 tracking-tight">
            {testsCount.toLocaleString()}
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-xs font-bold text-rose-700">
            <ArrowUpRight className="w-4 h-4" />
            <span>+24.6%</span>
            <span className="text-rose-500 font-normal">this month</span>
          </div>
        </div>

        {/* Card 2: Amber Card (Active Students) */}
        <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200/90 shadow-soft transition-all hover:scale-[1.01]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-800">Active Students</span>
            <div className="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-sm">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-amber-950 tracking-tight">
            {studentsCount.toLocaleString()}
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-xs font-bold text-amber-800">
            <ArrowUpRight className="w-4 h-4" />
            <span>+12.3%</span>
            <span className="text-amber-600 font-normal">active test takers</span>
          </div>
        </div>

        {/* Card 3: Emerald Card (Average Score) */}
        <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200/90 shadow-soft transition-all hover:scale-[1.01]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">Average Score</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-500 text-white flex items-center justify-center shadow-sm">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-emerald-950 tracking-tight">
            {avgScore}%
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-xs font-bold text-emerald-800">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>+5.2 pts</span>
            <span className="text-emerald-600 font-normal">cohort improvement</span>
          </div>
        </div>

        {/* Card 4: Blue Card (Questions Bank) */}
        <div className="p-5 rounded-2xl bg-blue-50 border border-blue-200/90 shadow-soft transition-all hover:scale-[1.01]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-800">Questions in Bank</span>
            <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-sm">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-blue-950 tracking-tight">
            {bankCount.toLocaleString()}
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-xs font-bold text-blue-800">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>AI Verified</span>
            <span className="text-blue-500 font-normal">with explanations</span>
          </div>
        </div>

      </div>

      {/* Latest Completed Assessment Banner (reflecting real test scores) */}
      {overviewData?.latestAttempt && (
        <div className="p-5 rounded-2xl bg-white border-2 border-emerald-200 shadow-soft flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-black shrink-0">
              <CheckCircle2 className="w-6 h-6 text-emerald-700" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black text-slate-900">{overviewData.latestAttempt.testTitle}</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                  Latest Assessment Completed
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Submitted {new Date(overviewData.latestAttempt.submittedAt).toLocaleTimeString()} • {overviewData.latestAttempt.subject} • {overviewData.latestAttempt.correctCount} / {overviewData.latestAttempt.results?.length || 0} Questions Correct
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <div className="text-right">
              <div className="text-2xl font-black text-emerald-700">{overviewData.latestAttempt.percentage}%</div>
              <div className="text-[10px] font-bold text-slate-400">{overviewData.latestAttempt.marksObtained} / {overviewData.latestAttempt.totalMarks} Marks</div>
            </div>
            <button
              onClick={onNavigateToGenerator}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-colors shadow-xs"
            >
              Take Another Test
            </button>
          </div>
        </div>
      )}

      {/* Main Grid: Score Progression Chart (Left) + Question Types Donut (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Interactive Area Growth Chart */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-800 text-sm">Cohort Score Progression</h3>
              <p className="text-slate-500 text-xs">Average examination score trend over time</p>
            </div>
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
              {['7D', '30D', '90D', '12M'].map(r => (
                <button
                  key={r}
                  onClick={() => handleRangeChange(r)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                    selectedRange === r ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <AreaTrendChart data={seriesData} title="Score Progression" />
        </div>

        {/* Right Column: Question Types Donut */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-soft">
          <h3 className="font-bold text-slate-800 text-sm mb-1">Question Type Distribution</h3>
          <p className="text-slate-500 text-xs mb-4">Breakdown of assessment items in current repository</p>
          <DonutChart items={donutItems} totalPercentage={78} title="Question Types" />
        </div>

      </div>

      {/* Bottom Section: Quick Actions & Assessment Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
              PDF
            </div>
            <div>
              <p className="text-xs font-bold text-slate-800">Upload Syllabus Document</p>
              <p className="text-[11px] text-slate-500">Auto-extract questions from PDF or DOCX</p>
            </div>
          </div>
          <button 
            onClick={onNavigateToGenerator}
            className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700"
          >
            Upload
          </button>
        </div>

        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              AI
            </div>
            <div>
              <p className="text-xs font-bold text-slate-800">Generate from Topic</p>
              <p className="text-[11px] text-slate-500">Enter subject keywords for instant quiz</p>
            </div>
          </div>
          <button 
            onClick={onNavigateToGenerator}
            className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-xs font-bold hover:bg-emerald-700"
          >
            Create
          </button>
        </div>

        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
              YT
            </div>
            <div>
              <p className="text-xs font-bold text-slate-800">Video URL to Quiz</p>
              <p className="text-[11px] text-slate-500">Transcribe lecture videos into test papers</p>
            </div>
          </div>
          <button 
            onClick={onNavigateToGenerator}
            className="px-3 py-1.5 bg-purple-600 text-white rounded-lg text-xs font-bold hover:bg-purple-700"
          >
            Transcribe
          </button>
        </div>
      </div>

    </div>
  )
}
