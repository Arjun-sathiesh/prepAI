import React, { useState, useEffect } from 'react'
import { DonutChart } from '../common/Charts'
import { fetchTests, fetchTest } from '../../api/client'
import { 
  Search, 
  ArrowUpRight, 
  MoreVertical, 
  ChevronLeft, 
  ChevronRight, 
  FileText, 
  CheckCircle2, 
  Wand2,
  BookOpen,
  Play
} from 'lucide-react'

export default function AssessmentsRepoView({ onTakeTest }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [difficultyFilter, setDifficultyFilter] = useState('All')
  const [tests, setTests] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadingTestId, setLoadingTestId] = useState(null)

  const loadData = () => {
    setLoading(true)
    fetchTests(searchTerm, difficultyFilter)
      .then(res => setTests(res.tests || []))
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  const handleStartTest = async (testId) => {
    if (!onTakeTest) return
    setLoadingTestId(testId)
    try {
      const res = await fetchTest(testId)
      if (res && res.test) {
        onTakeTest(res.test)
      }
    } catch (err) {
      console.error('Failed to open test:', err)
    } finally {
      setLoadingTestId(null)
    }
  }

  useEffect(() => {
    loadData()
  }, [searchTerm, difficultyFilter])

  const donutItems = [
    { name: 'Medium Difficulty', percentage: 48, amount: '68 Tests', color: '#f59e0b', bg: 'bg-amber-500', lightBg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-200' },
    { name: 'Hard / Analytical', percentage: 32, amount: '45 Tests', color: '#f43f5e', bg: 'bg-rose-500', lightBg: 'bg-rose-50', text: 'text-rose-600', border: 'border-rose-200' },
    { name: 'Easy / Recall', percentage: 20, amount: '29 Tests', color: '#10b981', bg: 'bg-emerald-500', lightBg: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-200' },
  ]

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      
      {/* 4 Top KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-5 rounded-2xl bg-rose-50 border border-rose-200 shadow-soft">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-700">Total Assessments</span>
            <div className="w-8 h-8 rounded-xl bg-rose-500 text-white flex items-center justify-center shadow-sm">
              <FileText className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-rose-950 tracking-tight">{tests.length} Papers</div>
          <div className="flex items-center gap-1.5 mt-2 text-xs font-bold text-rose-700">
            <ArrowUpRight className="w-4 h-4" />
            <span>+24.8%</span>
            <span className="text-rose-500 font-normal">this semester</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 shadow-soft">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-800">Questions in Bank</span>
            <div className="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-sm">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-amber-950 tracking-tight">4,850 Qs</div>
          <div className="flex items-center gap-1.5 mt-2 text-xs font-bold text-amber-800">
            <ArrowUpRight className="w-4 h-4" />
            <span>+8.2%</span>
            <span className="text-amber-600 font-normal">with verified rubrics</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-teal-50 border border-teal-200 shadow-soft">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-800">Test Completion Rate</span>
            <div className="w-8 h-8 rounded-xl bg-teal-500 text-white flex items-center justify-center shadow-sm">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-teal-950 tracking-tight">92.4%</div>
          <div className="flex items-center gap-1.5 mt-2 text-xs font-bold text-teal-800">
            <ArrowUpRight className="w-4 h-4" />
            <span>+1.1%</span>
            <span className="text-teal-600 font-normal">on-time submission</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-purple-50 border border-purple-200 shadow-soft">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-800">Avg AI Gen Time</span>
            <div className="w-8 h-8 rounded-xl bg-purple-500 text-white flex items-center justify-center shadow-sm">
              <Wand2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-purple-950 tracking-tight">4.2 sec</div>
          <div className="flex items-center gap-1.5 mt-2 text-xs font-bold text-purple-800">
            <ArrowUpRight className="w-4 h-4" />
            <span>Fast</span>
            <span className="text-purple-600 font-normal">per 25 questions</span>
          </div>
        </div>
      </div>

      {/* Main Section: Donut Chart + Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5">
          <DonutChart items={donutItems} totalPercentage={74} title="Difficulty Level Breakdown" />
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-soft overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-extrabold text-slate-800 text-sm">Generated Question Papers</h3>
              <p className="text-xs text-slate-500">Live question and test repository</p>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter by title, subject..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <select
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value)}
                className="py-1.5 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none"
              >
                <option value="All">All Difficulties</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px] border-b border-slate-100">
                <tr>
                  <th className="py-3 px-4">Test Title & Identifier</th>
                  <th className="py-3 px-4">Subject</th>
                  <th className="py-3 px-4">Difficulty</th>
                  <th className="py-3 px-4">Questions</th>
                  <th className="py-3 px-4">Status & Score</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {tests.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center shrink-0">
                          <FileText className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-bold text-slate-800">{row.title}</div>
                          <div className="text-[10px] text-slate-400 font-mono">{row.id} • {row.createdAt}</div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-slate-600">
                      {row.subject}
                    </td>

                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        row.difficulty === 'Easy' 
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                          : row.difficulty === 'Medium'
                          ? 'bg-amber-50 text-amber-800 border border-amber-200'
                          : 'bg-rose-50 text-rose-700 border border-rose-200'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          row.difficulty === 'Easy' ? 'bg-emerald-500' : row.difficulty === 'Medium' ? 'bg-amber-500' : 'bg-rose-500'
                        }`} />
                        {row.difficulty}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 font-mono font-bold text-slate-900">
                      {row.questionCount} Qs
                    </td>

                    <td className="py-3.5 px-4">
                      {row.completed ? (
                        <div className="flex items-center gap-1.5">
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-black border border-emerald-200">
                            {row.latestScore}% ({row.marksObtained}/{row.totalMarks})
                          </span>
                        </div>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold">
                          Ready to Take
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => handleStartTest(row.id)}
                        disabled={loadingTestId === row.id}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold text-[11px] transition-colors shadow-xs"
                      >
                        {loadingTestId === row.id ? (
                          <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <Play className="w-3 h-3 fill-current" />
                        )}
                        <span>{row.completed ? 'Retake' : 'Take Test'}</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-3.5 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between text-xs text-slate-500">
            <span>Showing {tests.length} question papers</span>
            <div className="flex items-center gap-1">
              <button className="p-1.5 rounded-lg border border-slate-200 hover:bg-white text-slate-600 disabled:opacity-40" disabled>
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="px-2.5 py-1 rounded-lg bg-blue-600 text-white font-bold">1</button>
              <button className="px-2.5 py-1 rounded-lg hover:bg-white text-slate-600">2</button>
              <button className="p-1.5 rounded-lg border border-slate-200 hover:bg-white text-slate-600">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </div>

    </div>
  )
}
