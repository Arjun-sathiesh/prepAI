import React, { useState, useEffect } from 'react'
import { DonutChart } from '../common/Charts'
import { fetchTransactions, fetchOverview } from '../../api/client'
import { DONUT_DATA } from '../../data/mockData'
import { 
  Search, 
  ArrowUpRight, 
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  CreditCard,
  ShoppingBag,
  Percent,
  RefreshCw
} from 'lucide-react'

export default function AnalyticsView() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)

  const loadData = () => {
    setLoading(true)
    fetchTransactions(searchTerm, statusFilter)
      .then(res => setTransactions(res.transactions))
      .catch(err => console.log('Error fetching transactions', err))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadData()
  }, [searchTerm, statusFilter])

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 bg-white">
      
      {/* 4 Top KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Pink Card: Total Revenue */}
        <div className="p-5 rounded-2xl bg-rose-50 border border-rose-200/90 shadow-soft">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-700">Total Revenue</span>
            <div className="w-8 h-8 rounded-xl bg-rose-500 text-white flex items-center justify-center shadow-sm">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-rose-950 tracking-tight">$48,250.00</div>
          <div className="flex items-center gap-1.5 mt-2 text-xs font-bold text-rose-700">
            <ArrowUpRight className="w-4 h-4" />
            <span>+24.8%</span>
            <span className="text-rose-500 font-normal">YoY growth</span>
          </div>
        </div>

        {/* Yellow Card: Total Orders */}
        <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200/90 shadow-soft">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-800">Total Orders</span>
            <div className="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-sm">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-amber-950 tracking-tight">1,240</div>
          <div className="flex items-center gap-1.5 mt-2 text-xs font-bold text-amber-800">
            <ArrowUpRight className="w-4 h-4" />
            <span>+8.2%</span>
            <span className="text-amber-600 font-normal">completed orders</span>
          </div>
        </div>

        {/* Teal Card: Conversion Rate */}
        <div className="p-5 rounded-2xl bg-teal-50 border border-teal-200/90 shadow-soft">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-800">Conversion Rate</span>
            <div className="w-8 h-8 rounded-xl bg-teal-500 text-white flex items-center justify-center shadow-sm">
              <Percent className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-teal-950 tracking-tight">4.8%</div>
          <div className="flex items-center gap-1.5 mt-2 text-xs font-bold text-teal-800">
            <ArrowUpRight className="w-4 h-4" />
            <span>+1.1%</span>
            <span className="text-teal-600 font-normal">funnel throughput</span>
          </div>
        </div>

        {/* Purple Card: Average Order Value */}
        <div className="p-5 rounded-2xl bg-purple-50 border border-purple-200/90 shadow-soft">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-800">Avg Value</span>
            <div className="w-8 h-8 rounded-xl bg-purple-500 text-white flex items-center justify-center shadow-sm">
              <CreditCard className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-purple-950 tracking-tight">$185.00</div>
          <div className="flex items-center gap-1.5 mt-2 text-xs font-bold text-purple-800">
            <ArrowUpRight className="w-4 h-4" />
            <span>+5.4%</span>
            <span className="text-purple-600 font-normal">basket size</span>
          </div>
        </div>

      </div>

      {/* Main Section: Donut Chart (Left) + Full Data Table (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Donut Chart */}
        <div className="lg:col-span-5">
          <DonutChart items={DONUT_DATA} totalPercentage={74} title="Category Performance Index" />
        </div>

        {/* Right Column: Searchable Interactive Data Table */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-soft overflow-hidden">
          
          {/* Table Header Controls */}
          <div className="p-5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-slate-800 text-sm">Transaction Ledger</h3>
                <button 
                  onClick={loadData}
                  className="p-1 text-slate-400 hover:text-slate-600 rounded" 
                  title="Refresh from backend"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-blue-600' : ''}`} />
                </button>
              </div>
              <p className="text-xs text-slate-500">Live indexed operations</p>
            </div>

            <div className="flex items-center gap-2">
              {/* Search input */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter records..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              {/* Status filter */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="py-1.5 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none"
              >
                <option value="All">All Statuses</option>
                <option value="Completed">Completed</option>
                <option value="In Review">In Review</option>
                <option value="Pending">Pending</option>
              </select>
            </div>
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px] border-b border-slate-100">
                <tr>
                  <th className="py-3 px-4">Transaction / Customer</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Amount</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {transactions.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img src={row.avatar} alt="" className="w-7 h-7 rounded-full object-cover" />
                        <div>
                          <div className="font-bold text-slate-800">{row.customer}</div>
                          <div className="text-[10px] text-slate-400 font-mono">{row.id} • {row.date}</div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-slate-600">
                      {row.category}
                    </td>

                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        row.status === 'Completed' 
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                          : row.status === 'In Review'
                          ? 'bg-amber-50 text-amber-800 border border-amber-200'
                          : 'bg-purple-50 text-purple-700 border border-purple-200'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          row.status === 'Completed' ? 'bg-emerald-500' : row.status === 'In Review' ? 'bg-amber-500' : 'bg-purple-500'
                        }`} />
                        {row.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 font-mono font-bold text-slate-900">
                      {row.amount}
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

          {/* Table Footer / Pagination */}
          <div className="p-3.5 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between text-xs text-slate-500">
            <span>Showing {transactions.length} records</span>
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
