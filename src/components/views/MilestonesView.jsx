import React, { useState, useEffect } from 'react'
import { fetchMilestones } from '../../api/client'
import { 
  Target, 
  CheckCircle2, 
  Clock, 
  Calendar, 
  ArrowUpRight, 
  Share2, 
  Download, 
  Award,
  BookOpen
} from 'lucide-react'

export default function MilestonesView() {
  const [data, setData] = useState({
    targetScore: 92,
    milestones: [
      { id: 'm-1', title: 'Q4 Final Exam Question Bank (CS301)', percent: 88, status: 'On Track', due: 'Oct 28', tag: 'Curriculum Core', color: 'bg-emerald-500', barBg: 'bg-emerald-100', text: 'text-emerald-700' },
      { id: 'm-2', title: 'Midterm Grading & Rubric Calibration', percent: 100, status: 'Completed', due: 'Oct 15', tag: 'Assessment', color: 'bg-blue-600', barBg: 'bg-blue-100', text: 'text-blue-700' },
      { id: 'm-3', title: 'Bloom\'s Taxonomy Question Balance Audit', percent: 72, status: 'In Review', due: 'Nov 10', tag: 'Quality Assurance', color: 'bg-amber-500', barBg: 'bg-amber-100', text: 'text-amber-800' },
      { id: 'm-4', title: 'Semester 1 Remedial Diagnostic Quizzes', percent: 45, status: 'In Progress', due: 'Nov 24', tag: 'Adaptive Learning', color: 'bg-purple-500', barBg: 'bg-purple-100', text: 'text-purple-700' },
    ],
    activities: [
      { id: 'act-1', user: 'Prof. Sarah Jenkins', role: 'Head of CS Dept', action: 'approved 35 multiple-choice questions for Operating Systems', time: '15m ago', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
      { id: 'act-2', user: 'Dr. Michael Chang', role: 'Faculty Evaluator', action: 'calibrated rubrics for Database Systems final test paper', time: '1h ago', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
      { id: 'act-3', user: 'Elena Rostova', role: 'Assessment Specialist', action: 'verified difficulty distribution for Data Structures exam', time: '3h ago', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop' },
      { id: 'act-4', user: 'PrepAI Auto-Engine', role: 'AI Generation Agent', action: 'generated 20 new descriptive questions on Neural Networks', time: '5h ago', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
    ]
  })

  useEffect(() => {
    fetchMilestones()
      .then(res => {
        if (res) setData(prev => ({ ...prev, ...res }))
      })
      .catch(err => console.log('Using default milestones', err))
  }, [])

  const milestonesList = data?.milestones || []
  const activitiesList = data?.activities || []
  const dialScore = data?.targetScore ?? 92

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      
      {/* Top Row: Score Dial Card (Left) + Activity Feed (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Yellow Score Card */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-amber-50 border border-amber-200/90 shadow-soft flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-900">Syllabus Completion Index</span>
            <span className="text-xs font-bold bg-amber-200/80 text-amber-900 px-2.5 py-0.5 rounded-full">
              Fall 2026
            </span>
          </div>

          <div className="flex items-center gap-6 my-auto">
            {/* Score Ring */}
            <div className="relative flex items-center justify-center shrink-0">
              <svg width="120" height="120" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="50" fill="transparent" stroke="#fde68a" strokeWidth="12" />
                <circle 
                  cx="60" 
                  cy="60" 
                  r="50" 
                  fill="transparent" 
                  stroke="#f59e0b" 
                  strokeWidth="12" 
                  strokeDasharray="314" 
                  strokeDashoffset={314 - (314 * dialScore) / 100}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute text-center">
                <span className="text-2xl font-black text-amber-950">{dialScore}%</span>
                <span className="block text-[9px] font-bold text-amber-700 uppercase">Target</span>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-base font-black text-amber-950">Curriculum Target Met</h4>
              <p className="text-xs text-amber-800 leading-relaxed">
                92% of scheduled learning modules have question papers and diagnostic rubrics ready for examination.
              </p>
              <div className="flex items-center gap-2 pt-1 text-xs font-bold text-amber-900">
                <Award className="w-4 h-4 text-amber-600" />
                <span>Highest Accreditation Tier</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-amber-200/80 flex items-center justify-between text-xs text-amber-900 font-semibold">
            <span>Next Faculty Calibration: Oct 24</span>
            <span className="text-amber-700">12 Days Remaining</span>
          </div>
        </div>

        {/* Recent Activity Timeline */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-soft flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-800 text-sm">Faculty Assessment Activity</h3>
              <p className="text-slate-500 text-xs">Recent question bank updates, reviews, and test publications</p>
            </div>
            <button className="text-xs font-bold text-blue-600 hover:text-blue-700">View All</button>
          </div>

          <div className="space-y-3 my-auto">
            {activitiesList.map(act => (
              <div key={act.id} className="flex items-start gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 hover:bg-slate-100/60 transition-colors">
                <img 
                  src={act.avatar} 
                  alt={act.user} 
                  className="w-8 h-8 rounded-full object-cover shrink-0 mt-0.5 border border-slate-200" 
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-800 truncate">{act.user}</span>
                    <span className="text-[10px] text-slate-600 shrink-0">{act.time}</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">
                    <span className="font-semibold text-slate-700">{act.role}: </span>
                    {act.action}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Curriculum Milestones Progress Bars */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-soft">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-bold text-slate-800 text-sm">Curriculum Assessment Deliverables</h3>
            <p className="text-slate-500 text-xs">Milestone progress across academic departments</p>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        <div className="space-y-5">
          {milestonesList.map(m => (
            <div key={m.id} className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900">{m.title}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${m.text} ${m.barBg}`}>
                    {m.tag}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-slate-600 font-medium">Due: {m.due}</span>
                  <span className="font-black text-slate-900">{m.percent}%</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden">
                <div 
                  className={`h-full rounded-full ${m.color} transition-all duration-700 ease-out`}
                  style={{ width: `${m.percent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}
