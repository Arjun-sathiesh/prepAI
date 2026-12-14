import React, { useState, useEffect } from 'react'
import { fetchTasks, createTask } from '../../api/client'
import { SPRINT_DAYS } from '../../data/mockData'
import { 
  Plus, 
  MoreVertical,
  CheckCircle2
} from 'lucide-react'

export default function SprintOperationsView() {
  const [selectedDay, setSelectedDay] = useState('Fri')
  const [filterPriority, setFilterPriority] = useState('All')
  const [tasks, setTasks] = useState([])
  const [stats, setStats] = useState({ completed: 384, inDevelopment: 42, activeTeam: 28, blocked: 3 })
  const [showAddModal, setShowAddModal] = useState(false)
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [newTaskPriority, setNewTaskPriority] = useState('High')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const loadTasks = () => {
    fetchTasks(filterPriority)
      .then(res => {
        setTasks(res.tasks)
        if (res.stats) setStats(res.stats)
      })
      .catch(err => console.log('Error loading tasks', err))
  }

  useEffect(() => {
    loadTasks()
  }, [filterPriority])

  const handleAddTask = async (e) => {
    e.preventDefault()
    if (!newTaskTitle) return
    setIsSubmitting(true)
    try {
      await createTask({
        title: newTaskTitle,
        priority: newTaskPriority,
        stage: 'In Development',
        assignee: 'Sarah Jenkins',
        due: 'Oct 25'
      })
      setNewTaskTitle('')
      setShowAddModal(false)
      loadTasks()
    } catch (err) {
      console.log('Error creating task', err)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 bg-white">
      
      {/* 4 Top Operational KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Mint Card: Tasks Done */}
        <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200/90 shadow-soft">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-800">Tasks Completed</div>
          <div className="text-2xl font-black text-emerald-950 mt-1 tracking-tight">{stats.completed} Done</div>
          <div className="text-[11px] font-semibold text-emerald-700 mt-1">94% velocity completion</div>
        </div>

        {/* Amber Card: In Progress */}
        <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200/90 shadow-soft">
          <div className="text-xs font-bold uppercase tracking-wider text-amber-800">In Development</div>
          <div className="text-2xl font-black text-amber-950 mt-1 tracking-tight">{stats.inDevelopment} Active</div>
          <div className="text-[11px] font-semibold text-amber-700 mt-1">Across 4 sprint pods</div>
        </div>

        {/* Blue Card: Active Team Members */}
        <div className="p-5 rounded-2xl bg-blue-50 border border-blue-200/90 shadow-soft">
          <div className="text-xs font-bold uppercase tracking-wider text-blue-700">Team Engineers</div>
          <div className="text-2xl font-black text-blue-950 mt-1 tracking-tight">{stats.activeTeam} On Duty</div>
          <div className="text-[11px] font-semibold text-blue-600 mt-1">100% sprint coverage</div>
        </div>

        {/* Rose Card: Blocked / Overdue */}
        <div className="p-5 rounded-2xl bg-rose-50 border border-rose-200/90 shadow-soft">
          <div className="text-xs font-bold uppercase tracking-wider text-rose-700">Impediments</div>
          <div className="text-2xl font-black text-rose-950 mt-1 tracking-tight">{stats.blocked} Blocked</div>
          <div className="text-[11px] font-semibold text-rose-600 mt-1">Requires architectural sign-off</div>
        </div>

      </div>

      {/* Sprint Schedule Week Selector */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-soft space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-extrabold text-slate-800 text-sm">Sprint 42 Weekly Schedule</h3>
            <p className="text-xs text-slate-500">October 13 – October 19, 2026</p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-500/20 transition-all hover:scale-[1.02]"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Sprint Task</span>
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
                {d.tasksCount} tasks
              </div>
            </button>
          ))}
        </div>

        {/* Pipeline Multi-segment Bar */}
        <div className="pt-2">
          <div className="flex justify-between text-xs font-bold text-slate-600 mb-2">
            <span>Overall Sprint Pipeline Distribution</span>
            <span>56 total work units</span>
          </div>

          <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden flex">
            <div className="bg-emerald-500 h-full" style={{ width: '45%' }} title="Deployed (45%)" />
            <div className="bg-blue-500 h-full" style={{ width: '25%' }} title="QA & Review (25%)" />
            <div className="bg-amber-500 h-full" style={{ width: '20%' }} title="In Development (20%)" />
            <div className="bg-rose-500 h-full" style={{ width: '10%' }} title="Backlog (10%)" />
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-2 text-[11px] font-semibold text-slate-500">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Deployed (45%)</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span> QA / Review (25%)</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> In Progress (20%)</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span> Backlog (10%)</span>
          </div>
        </div>
      </div>

      {/* Operational Task Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-soft overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-extrabold text-slate-800 text-sm">Sprint Task Board & Allocation</h3>
            <p className="text-xs text-slate-500">Live work items for {selectedDay} execution (Synced with Express)</p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">Priority:</span>
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="py-1.5 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none"
            >
              <option value="All">All Priorities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px] border-b border-slate-100">
              <tr>
                <th className="py-3 px-4">Task Identifier & Title</th>
                <th className="py-3 px-4">Priority</th>
                <th className="py-3 px-4">Sprint Stage</th>
                <th className="py-3 px-4">Assignee</th>
                <th className="py-3 px-4">Target Date</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {tasks.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-slate-900">{t.title}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{t.id}</div>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      t.priority === 'High' 
                        ? 'bg-rose-50 text-rose-700 border border-rose-200' 
                        : t.priority === 'Medium'
                        ? 'bg-amber-50 text-amber-800 border border-amber-200'
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {t.priority}
                    </span>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className="font-semibold text-slate-700">{t.stage}</span>
                  </td>

                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2">
                      <img src={t.avatar} alt="" className="w-6 h-6 rounded-full object-cover" />
                      <span className="text-slate-800 font-semibold">{t.assignee}</span>
                    </div>
                  </td>

                  <td className="py-3.5 px-4 font-medium text-slate-600">
                    {t.due}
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

      {/* Add Task Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-1">Create Sprint Task</h3>
            <p className="text-xs text-slate-500 mb-4">Add a new operational work unit to backend database</p>

            <form onSubmit={handleAddTask} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Task Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Implement Webhook retry backoff"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Priority</label>
                <select
                  value={newTaskPriority}
                  onChange={(e) => setNewTaskPriority(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none"
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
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
                  disabled={isSubmitting}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/20"
                >
                  {isSubmitting ? 'Saving to Database...' : 'Add Task'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  )
}
