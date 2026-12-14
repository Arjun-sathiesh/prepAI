import React, { useState, useEffect } from 'react'
import { fetchQuestions, createQuestion } from '../../api/client'
import { SPRINT_DAYS } from '../../data/mockData'
import { 
  Plus, 
  MoreVertical,
  CalendarCheck2, 
  BookOpen, 
  CheckCircle2, 
  HelpCircle
} from 'lucide-react'

export default function ExamScheduleView() {
  const [selectedDay, setSelectedDay] = useState('Fri')
  const [filterDifficulty, setFilterDifficulty] = useState('All')
  const [questions, setQuestions] = useState([])
  const [showAddModal, setShowAddModal] = useState(false)
  const [newQuestionText, setNewQuestionText] = useState('')
  const [newDifficulty, setNewDifficulty] = useState('Medium')
  const [newType, setNewType] = useState('MCQ')

  const loadData = () => {
    fetchQuestions(filterDifficulty).then(res => {
      if (res.questions) setQuestions(res.questions)
    }).catch(() => {})
  }

  useEffect(() => {
    loadData()
  }, [filterDifficulty])

  const handleAddQuestion = async (e) => {
    e.preventDefault()
    if (!newQuestionText) return
    try {
      await createQuestion({
        question: newQuestionText,
        difficulty: newDifficulty,
        type: newType,
        subject: 'Computer Science'
      })
      setNewQuestionText('')
      setShowAddModal(false)
      loadData()
    } catch (err) {
      console.log('Error adding question', err)
    }
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Page Banner */}
      <div className="flex items-center justify-between bg-white/90 backdrop-blur-sm border-2 border-amber-200 rounded-2xl px-5 py-3 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-xs" />
          <span className="text-xs font-black text-amber-950">Exam Schedule & Question Bank</span>
        </div>
        <span className="text-[10px] font-bold bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded-full border border-amber-200">
          Weekly Calendar
        </span>
      </div>
      
      {/* 4 Top Operational KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 shadow-soft">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-800">Tests Completed</div>
          <div className="text-2xl font-black text-emerald-950 mt-1 tracking-tight">384 Delivered</div>
          <div className="text-[11px] font-semibold text-emerald-700 mt-1">94% velocity completion</div>
        </div>

        <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 shadow-soft">
          <div className="text-xs font-bold uppercase tracking-wider text-amber-800">Scheduled Exams</div>
          <div className="text-2xl font-black text-amber-950 mt-1 tracking-tight">42 Upcoming</div>
          <div className="text-[11px] font-semibold text-amber-700 mt-1">Across 4 curriculum cohorts</div>
        </div>

        <div className="p-5 rounded-2xl bg-blue-50 border border-blue-200 shadow-soft">
          <div className="text-xs font-bold uppercase tracking-wider text-blue-700">Enrolled Students</div>
          <div className="text-2xl font-black text-blue-950 mt-1 tracking-tight">128 Candidates</div>
          <div className="text-[11px] font-semibold text-blue-600 mt-1">Active in online portal</div>
        </div>

        <div className="p-5 rounded-2xl bg-rose-50 border border-rose-200 shadow-soft">
          <div className="text-xs font-bold uppercase tracking-wider text-rose-700">Flagged Questions</div>
          <div className="text-2xl font-black text-rose-950 mt-1 tracking-tight">3 In Review</div>
          <div className="text-[11px] font-semibold text-rose-600 mt-1">Ambiguous distractor options</div>
        </div>
      </div>

      {/* Weekly Exam Schedule */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-soft space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-extrabold text-slate-800 text-sm">Weekly Exam and Quiz Schedule</h3>
            <p className="text-xs text-slate-500">October 13 – October 19, 2026</p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-500/20 transition-all hover:scale-[1.02]"
          >
            <Plus className="w-4 h-4" />
            <span>Add Custom Question to Bank</span>
          </button>
        </div>

        {/* Days of Week Pills (Mon - Sun) */}
        <div className="grid grid-cols-7 gap-2 sm:gap-3">
          {SPRINT_DAYS.map((d) => (
            <button
              key={d.day}
              onClick={() => setSelectedDay(d.day)}
              className={`p-3 rounded-xl border text-center transition-all ${
                selectedDay === d.day
                  ? 'bg-gradient-to-b from-rose-500 to-pink-600 text-white border-rose-600 shadow-md shadow-rose-500/20 font-bold scale-[1.02]'
                  : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
              }`}
            >
              <div className="text-[11px] font-semibold uppercase">{d.day}</div>
              <div className="text-lg font-black my-0.5">{d.date}</div>
              <div className={`text-[10px] font-bold ${selectedDay === d.day ? 'text-rose-100' : 'text-slate-400'}`}>
                {d.tasksCount} tests
              </div>
            </button>
          ))}
        </div>

        {/* Question Review Pipeline Bar */}
        <div className="pt-2">
          <div className="flex justify-between text-xs font-bold text-slate-600 mb-2">
            <span>Assessment Question Review Pipeline</span>
            <span>4,850 questions verified</span>
          </div>

          <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden flex">
            <div className="bg-emerald-500 h-full" style={{ width: '45%' }} title="Published (45%)" />
            <div className="bg-blue-500 h-full" style={{ width: '25%' }} title="Reviewed (25%)" />
            <div className="bg-amber-500 h-full" style={{ width: '20%' }} title="AI Generated (20%)" />
            <div className="bg-rose-500 h-full" style={{ width: '10%' }} title="Draft (10%)" />
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-2 text-[11px] font-semibold text-slate-500">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Published in Tests (45%)</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span> Peer Reviewed (25%)</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> AI Generated (20%)</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span> Draft (10%)</span>
          </div>
        </div>
      </div>

      {/* Question Bank Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-soft overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-extrabold text-slate-800 text-sm">Question Bank Repository</h3>
            <p className="text-xs text-slate-500">Scheduled question pools for {selectedDay} exams</p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">Difficulty:</span>
            <select
              value={filterDifficulty}
              onChange={(e) => setFilterDifficulty(e.target.value)}
              className="py-1.5 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none"
            >
              <option value="All">All Levels</option>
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
                <th className="py-3 px-4">Question Prompt and ID</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Difficulty</th>
                <th className="py-3 px-4">Subject</th>
                <th className="py-3 px-4">Author</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {questions.map((q) => (
                <tr key={q.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4 max-w-md">
                    <div className="font-bold text-slate-900 line-clamp-1">{q.question}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{q.id}</div>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className="font-semibold text-slate-700">{q.type}</span>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      q.difficulty === 'Hard' 
                        ? 'bg-rose-50 text-rose-700 border border-rose-200' 
                        : q.difficulty === 'Medium'
                        ? 'bg-amber-50 text-amber-800 border border-amber-200'
                        : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    }`}>
                      {q.difficulty}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-slate-600">
                    {q.subject}
                  </td>

                  <td className="py-3.5 px-4 font-medium text-slate-700">
                    {q.author}
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <button className="p-1 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Question Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-1">Add Question to PrepAI Bank</h3>
            <p className="text-xs text-slate-500 mb-4">Add a new verified question to the assessment pool</p>

            <form onSubmit={handleAddQuestion} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Question Prompt</label>
                <textarea
                  required
                  rows={3}
                  placeholder="e.g. What is the difference between TCP and UDP?"
                  value={newQuestionText}
                  onChange={(e) => setNewQuestionText(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Question Type</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none"
                  >
                    <option value="MCQ">MCQ</option>
                    <option value="True/False">True/False</option>
                    <option value="Descriptive">Descriptive</option>
                    <option value="Fill in Blanks">Fill in Blanks</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Difficulty</label>
                  <select
                    value={newDifficulty}
                    onChange={(e) => setNewDifficulty(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/20"
                >
                  Save Question
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  )
}
