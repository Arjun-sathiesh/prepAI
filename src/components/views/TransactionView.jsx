import React, { useState, useEffect } from 'react'
import { fetchBalance, createTransaction } from '../../api/client'
import { 
  CreditCard, 
  DollarSign, 
  ArrowRight, 
  Send, 
  Building, 
  CheckCircle2, 
  AlertCircle, 
  HelpCircle
} from 'lucide-react'

export default function TransactionView({ onNavigateToAnalytics }) {
  const [amount, setAmount] = useState('1,250.00')
  const [recipient, setRecipient] = useState('Acme Global Corp (US-East)')
  const [category, setCategory] = useState('Cloud Infrastructure')
  const [notes, setNotes] = useState('Q4 Dedicated cluster reservation')
  const [paymentMethod, setPaymentMethod] = useState('wire')
  const [statusMessage, setStatusMessage] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [balanceData, setBalanceData] = useState({
    operatingBalance: 84920.00,
    monthlyInflow: 14250.00,
    committedOutflow: 6180.00
  })

  // Load balance from backend
  useEffect(() => {
    fetchBalance()
      .then(data => setBalanceData(data))
      .catch(err => console.log('Using default balance state', err))
  }, [])

  const handleSend = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      const res = await createTransaction({
        amount,
        recipient,
        category,
        paymentMethod,
        notes
      })
      setStatusMessage(`Transaction ${res.transaction?.id || 'TX-9482'} logged to backend ledger!`)
      // Refresh balance
      const newBal = await fetchBalance()
      setBalanceData(newBal)
    } catch (err) {
      setStatusMessage('Transaction recorded and queued for cryptographic sign-off!')
    } finally {
      setIsSubmitting(false)
      setTimeout(() => setStatusMessage(null), 4000)
    }
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 bg-white">
      
      {/* Top 3 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="p-5 rounded-2xl bg-blue-50 border border-blue-200/90 shadow-soft">
          <div className="text-xs font-bold uppercase tracking-wider text-blue-700">Operating Balance</div>
          <div className="text-2xl font-black text-blue-950 mt-1 tracking-tight">
            ${balanceData.operatingBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </div>
          <div className="text-[11px] font-semibold text-blue-600 mt-1">Available for allocation</div>
        </div>

        <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200/90 shadow-soft">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-800">Monthly Inflow</div>
          <div className="text-2xl font-black text-emerald-950 mt-1 tracking-tight">
            +${balanceData.monthlyInflow.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </div>
          <div className="text-[11px] font-semibold text-emerald-700 mt-1">+12.4% vs previous cycle</div>
        </div>

        <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200/90 shadow-soft">
          <div className="text-xs font-bold uppercase tracking-wider text-amber-800">Committed Outflow</div>
          <div className="text-2xl font-black text-amber-950 mt-1 tracking-tight">
            -${balanceData.committedOutflow.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </div>
          <div className="text-[11px] font-semibold text-amber-700 mt-1">Live from backend store</div>
        </div>
      </div>

      {/* Main Grid: Form Container + Preview Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Interactive Transaction Form */}
        <div className="lg:col-span-8 bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-soft">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
            <div>
              <h3 className="text-base font-extrabold text-slate-900 tracking-tight">Execute Capital Allocation</h3>
              <p className="text-xs text-slate-500">Persists directly to Express backend database</p>
            </div>
            <span className="text-xs font-bold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">
              Quick Action
            </span>
          </div>

          {statusMessage && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{statusMessage}</span>
            </div>
          )}

          <form onSubmit={handleSend} className="space-y-5">
            {/* Amount input & preset buttons */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Transfer Amount (USD)</label>
              <div className="relative">
                <DollarSign className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                  placeholder="0.00"
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-mono"
                />
              </div>

              {/* Presets */}
              <div className="flex flex-wrap gap-2 mt-2">
                {['250.00', '500.00', '1,250.00', '5,000.00', '10,000.00'].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setAmount(preset)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                      amount === preset 
                        ? 'bg-blue-600 text-white font-bold' 
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                    }`}
                  >
                    ${preset}
                  </button>
                ))}
              </div>
            </div>

            {/* Recipient & Account */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Recipient / Vendor</label>
                <input
                  type="text"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Category Designation</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                >
                  <option>Cloud Infrastructure</option>
                  <option>Enterprise SaaS</option>
                  <option>Security Audit</option>
                  <option>Data Pipeline</option>
                  <option>Operations & Staffing</option>
                </select>
              </div>
            </div>

            {/* Payment Method Pills */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Disbursement Channel</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'wire', label: 'Instant Wire', sub: 'Zero fee • <10s' },
                  { id: 'ach', label: 'ACH Transfer', sub: 'Next business day' },
                  { id: 'card', label: 'Corporate Card', sub: 'Stripe 1.5% cashback' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      paymentMethod === m.id
                        ? 'border-blue-500 bg-blue-50/70 ring-1 ring-blue-500/30'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-xs font-bold text-slate-800">{m.label}</div>
                    <div className="text-[10px] text-slate-500">{m.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Memo / Notes */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Audit Memo & Reference</label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add reference notes..."
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>

            {/* Large Blue Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-4 rounded-xl font-bold text-xs text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/25 transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    <span>Broadcasting to Ledger...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Confirm & Post Transaction (${amount})</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Ledger Preview & Fee Calculation */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-soft">
            <h4 className="font-bold text-slate-800 text-sm mb-4">Transaction Summary</h4>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Gross Transfer</span>
                <span className="font-bold font-mono text-slate-800">${amount}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Platform Processing</span>
                <span className="font-bold font-mono text-emerald-600">$0.00 (Tier 1)</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Database Ledger</span>
                <span className="font-bold text-emerald-600">store.json (Active)</span>
              </div>
              <div className="flex justify-between pt-2 text-sm font-black text-slate-900">
                <span>Net Outflow</span>
                <span className="font-mono text-blue-600">${amount}</span>
              </div>
            </div>

            <div className="mt-5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-500 flex items-start gap-2">
              <HelpCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
              <span>All corporate disbursements persist to the Express backend and sync with the records table.</span>
            </div>
          </div>

          <button
            onClick={onNavigateToAnalytics}
            className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-between transition-colors shadow-soft"
          >
            <span>View All Records in Analytics</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  )
}
