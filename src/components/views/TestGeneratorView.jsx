import React, { useState, useEffect } from 'react'
import { fetchCredits, generateTest, submitTest } from '../../api/client'
import { 
  Wand2, 
  UploadCloud, 
  FileText, 
  Type, 
  Search, 
  Video, 
  CheckCircle2, 
  XCircle,
  AlertCircle,
  Sparkles, 
  HelpCircle,
  ArrowRight,
  RotateCcw,
  BookOpen,
  Award,
  BarChart3,
  Check,
  Clock,
  ChevronRight,
  ShieldAlert
} from 'lucide-react'

export default function TestGeneratorView({ onNavigateToRepository, onNavigateToDiagnostics, initialTest }) {
  const [activeTab, setActiveTab] = useState('text')
  const [title, setTitle] = useState('Operating Systems: Concurrency and Semaphores')
  const [subject, setSubject] = useState('Computer Systems')
  const [sourceContent, setSourceContent] = useState('Deadlock is a situation where a set of processes are blocked because each process is holding a resource and waiting for another resource acquired by some other process. Four necessary conditions for deadlock are Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.')
  const [difficulty, setDifficulty] = useState('Medium')
  const [questionCount, setQuestionCount] = useState('5')
  const [selectedTypes, setSelectedTypes] = useState(['MCQ', 'True/False', 'Descriptive'])
  const [credits, setCredits] = useState(850)
  
  const [isGenerating, setIsGenerating] = useState(false)
  const [generationStep, setGenerationStep] = useState(1)
  const [successResult, setSuccessResult] = useState(null)
  const [testSession, setTestSession] = useState(initialTest || null)
  const [answers, setAnswers] = useState({})
  const [testResult, setTestResult] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [filterResultType, setFilterResultType] = useState('all')

  useEffect(() => {
    fetchCredits().then(res => { if (res) setCredits(res.credits) }).catch(() => {})
  }, [])

  useEffect(() => {
    if (initialTest) {
      setTestSession(initialTest)
      setAnswers({})
      setTestResult(null)
    }
  }, [initialTest])

  // Timer effect for generation steps animation
  useEffect(() => {
    let interval
    if (isGenerating) {
      setGenerationStep(1)
      interval = setInterval(() => {
        setGenerationStep(prev => (prev < 3 ? prev + 1 : prev))
      }, 1600)
    } else {
      setGenerationStep(1)
    }
    return () => clearInterval(interval)
  }, [isGenerating])

  const toggleQuestionType = (type) => {
    setSelectedTypes(prev => {
      if (prev.includes(type)) {
        if (prev.length === 1) return prev // Keep at least one
        return prev.filter(t => t !== type)
      }
      return [...prev, type]
    })
  }

  const updateAnswer = (questionId, answer) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }))
  }

  const handleGenerate = async (e) => {
    if (e && e.preventDefault) e.preventDefault()
    setIsGenerating(true)
    setErrorMessage('')
    setTestResult(null)
    setTestSession(null)
    setAnswers({})

    try {
      const res = await generateTest({
        title,
        subject,
        sourceType: activeTab === 'pdf' ? 'PDF Upload' : activeTab === 'text' ? 'Type / Paste Text' : activeTab === 'topic' ? 'Topic Search' : 'Video URL',
        sourceContent,
        difficulty,
        questionCount: parseInt(questionCount, 10) || 5,
        questionTypes: selectedTypes
      })
      if (res && res.test) {
        setSuccessResult(res.test)
        setTestSession(res.test)
        if (res.remainingCredits !== undefined) setCredits(res.remainingCredits)
      } else {
        throw new Error('Test generation did not return a valid assessment object.')
      }
    } catch (err) {
      setErrorMessage(err.message || 'Failed to generate assessment. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleSubmitTest = async () => {
    if (!testSession || isSubmitting || testResult) return
    setIsSubmitting(true)
    setErrorMessage('')

    try {
      const response = await submitTest(testSession.id, answers, testSession.createdAt)
      if (response && response.attempt) {
        setTestResult(response.attempt)
        // Refresh credits or state
        fetchCredits().then(res => { if (res) setCredits(res.credits) }).catch(() => {})
      } else {
        throw new Error('Test evaluation failed to return an attempt record.')
      }
    } catch (err) {
      setErrorMessage(err.message || 'Assessment evaluation encountered an error.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleRetakeTest = () => {
    setAnswers({})
    setTestResult(null)
  }

  const handleNewTest = () => {
    setTestSession(null)
    setTestResult(null)
    setSuccessResult(null)
    setAnswers({})
  }

  // Answered questions count
  const answeredCount = testSession?.questions 
    ? testSession.questions.filter(q => answers[q.id] !== undefined && answers[q.id] !== '').length 
    : 0

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Page Banner */}
      <div className="flex items-center justify-between bg-white/90 backdrop-blur-sm border-2 border-rose-200 rounded-2xl px-5 py-3 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-xs" />
          <span className="text-xs font-black text-rose-950">AI Test Paper Generator & Analysis Engine</span>
        </div>
        <span className="text-[10px] font-bold bg-rose-100 text-rose-800 px-2.5 py-0.5 rounded-full border border-rose-200">
          PrepAI Multi-Source Engine
        </span>
      </div>
      
      {/* Top 3 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="p-5 rounded-2xl bg-blue-50 border border-blue-200 shadow-soft">
          <div className="text-xs font-bold uppercase tracking-wider text-blue-700">AI Generation Credits</div>
          <div className="text-2xl font-black text-blue-950 mt-1 tracking-tight">{credits} Available</div>
          <div className="text-[11px] font-semibold text-blue-600 mt-1">25 credits deducted per generation</div>
        </div>

        <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 shadow-soft">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-800">Question Paper Bank</div>
          <div className="text-2xl font-black text-emerald-950 mt-1 tracking-tight">142 Ready Papers</div>
          <div className="text-[11px] font-semibold text-emerald-700 mt-1">Full answer rubrics & LMS export</div>
        </div>

        <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 shadow-soft">
          <div className="text-xs font-bold uppercase tracking-wider text-amber-800">Cognitive Framework</div>
          <div className="text-2xl font-black text-amber-950 mt-1 tracking-tight">Bloom's Taxonomy</div>
          <div className="text-[11px] font-semibold text-amber-700 mt-1">Automated difficulty calibration</div>
        </div>
      </div>

      {/* Error Message Alert */}
      {errorMessage && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center justify-between gap-3 shadow-soft">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{errorMessage}</span>
          </div>
          <button onClick={() => setErrorMessage('')} className="text-rose-500 hover:text-rose-700 text-sm font-bold">×</button>
        </div>
      )}

      {/* Generation Loading State Animation */}
      {isGenerating && (
        <div className="bg-white rounded-2xl p-8 border-2 border-blue-200 shadow-card text-center space-y-5 animate-pulse">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 shadow-soft">
            <Wand2 className="w-8 h-8 animate-spin" />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900">PrepAI Engine Synthesizing Assessment</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
              Extracting domain concepts, formulating distractors, and generating rubrics based on source material.
            </p>
          </div>
          
          <div className="max-w-md mx-auto grid grid-cols-3 gap-2 pt-2">
            <div className={`p-2.5 rounded-xl border text-[11px] font-bold transition-all ${generationStep >= 1 ? 'bg-blue-50 border-blue-300 text-blue-700' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
              1. Parsing Context
            </div>
            <div className={`p-2.5 rounded-xl border text-[11px] font-bold transition-all ${generationStep >= 2 ? 'bg-indigo-50 border-indigo-300 text-indigo-700' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
              2. Crafting Qs & Rubrics
            </div>
            <div className={`p-2.5 rounded-xl border text-[11px] font-bold transition-all ${generationStep >= 3 ? 'bg-emerald-50 border-emerald-300 text-emerald-700' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
              3. Calibrating Difficulty
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* 1. TEST RESULT & ANALYSIS DASHBOARD (Shown after submitting test)  */}
      {/* ------------------------------------------------------------------ */}
      {testResult && (
        <div className="space-y-6">
          {/* Main Score Banner */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 text-white shadow-card border border-indigo-900/50">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-xs font-black">
                    Assessment Evaluation Complete
                  </span>
                  <span className="text-indigo-200 text-xs font-semibold">
                    Submitted: {new Date(testResult.submittedAt || Date.now()).toLocaleTimeString()}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                  {testResult.testTitle || testSession?.title || 'Assessment Results'}
                </h2>
                <p className="text-indigo-200 text-xs max-w-xl">
                  Subject: <span className="font-bold text-white">{testResult.subject || testSession?.subject}</span> • Difficulty: <span className="font-bold text-white">{testResult.difficulty || testSession?.difficulty}</span>
                </p>
              </div>

              {/* Score Dial & Grade */}
              <div className="flex items-center gap-5 bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20 shrink-0">
                <div className="text-center">
                  <div className="text-4xl font-black text-white tracking-tight">{testResult.percentage}%</div>
                  <div className="text-[11px] font-bold text-indigo-200 uppercase tracking-wider mt-0.5">Overall Score</div>
                </div>
                <div className="h-10 w-px bg-white/20" />
                <div>
                  <div className="text-base font-black text-emerald-300">
                    {testResult.marksObtained} / {testResult.totalMarks} Marks
                  </div>
                  <div className="inline-flex items-center gap-1 text-[11px] font-bold text-white mt-0.5">
                    <Award className="w-3.5 h-3.5 text-amber-300" />
                    <span>{testResult.percentage >= 85 ? 'Mastered (Grade A)' : testResult.percentage >= 70 ? 'Proficient (Grade B)' : 'Needs Review (Grade C)'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-white/10 text-xs">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <div className="text-indigo-300 text-[10px] uppercase font-bold">Correct Answers</div>
                <div className="text-xl font-black text-emerald-400 mt-1">{testResult.correctCount} Qs</div>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <div className="text-indigo-300 text-[10px] uppercase font-bold">Needs Review</div>
                <div className="text-xl font-black text-rose-400 mt-1">{testResult.incorrectCount} Qs</div>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <div className="text-indigo-300 text-[10px] uppercase font-bold">Unanswered</div>
                <div className="text-xl font-black text-amber-400 mt-1">{testResult.unansweredCount} Qs</div>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <div className="text-indigo-300 text-[10px] uppercase font-bold">Accuracy Rate</div>
                <div className="text-xl font-black text-cyan-400 mt-1">
                  {testResult.results?.length ? Math.round((testResult.correctCount / testResult.results.length) * 100) : 0}%
                </div>
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-700">Filter Analysis:</span>
              <button 
                onClick={() => setFilterResultType('all')} 
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${filterResultType === 'all' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
              >
                All ({testResult.results?.length || 0})
              </button>
              <button 
                onClick={() => setFilterResultType('correct')} 
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${filterResultType === 'correct' ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'}`}
              >
                Correct ({testResult.correctCount})
              </button>
              <button 
                onClick={() => setFilterResultType('review')} 
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${filterResultType === 'review' ? 'bg-rose-600 text-white' : 'bg-rose-50 text-rose-700 hover:bg-rose-100'}`}
              >
                Needs Review ({testResult.incorrectCount + testResult.unansweredCount})
              </button>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={handleRetakeTest}
                className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake Test</span>
              </button>
              <button
                onClick={handleNewTest}
                className="flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm transition-colors"
              >
                <Wand2 className="w-3.5 h-3.5" />
                <span>Generate New Assessment</span>
              </button>
              {onNavigateToDiagnostics && (
                <button
                  onClick={onNavigateToDiagnostics}
                  className="flex items-center gap-1.5 px-3.5 py-2 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-xl shadow-sm transition-colors"
                >
                  <BarChart3 className="w-3.5 h-3.5" />
                  <span>View Diagnostics Page</span>
                </button>
              )}
            </div>
          </div>

          {/* Detailed Question-by-Question Diagnostic Analysis */}
          <div className="space-y-4">
            <h3 className="text-base font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-blue-600" />
              <span>In-Depth Question & Answer Diagnostic Breakdown</span>
            </h3>

            {(testResult.results || [])
              .filter(r => {
                if (filterResultType === 'correct') return r.correct
                if (filterResultType === 'review') return !r.correct
                return true
              })
              .map((resItem, idx) => {
                const isCorrect = resItem.correct
                const isPartial = resItem.isPartiallyCorrect
                
                return (
                  <div 
                    key={resItem.questionId || idx} 
                    className={`rounded-2xl border p-6 bg-white shadow-soft transition-all ${
                      isCorrect 
                        ? 'border-emerald-200 hover:border-emerald-300' 
                        : isPartial 
                        ? 'border-amber-200 hover:border-amber-300' 
                        : 'border-rose-200 hover:border-rose-300'
                    }`}
                  >
                    {/* Header Row */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                      <div className="flex items-center gap-2.5">
                        <span className={`w-7 h-7 rounded-xl flex items-center justify-center font-black text-xs ${
                          isCorrect 
                            ? 'bg-emerald-100 text-emerald-800' 
                            : isPartial 
                            ? 'bg-amber-100 text-amber-900' 
                            : 'bg-rose-100 text-rose-800'
                        }`}>
                          {idx + 1}
                        </span>
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                          {resItem.type} Assessment Item
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`px-2.5 py-1 rounded-full text-[11px] font-black flex items-center gap-1.5 ${
                          isCorrect 
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' 
                            : isPartial 
                            ? 'bg-amber-50 text-amber-800 border border-amber-200' 
                            : 'bg-rose-50 text-rose-800 border border-rose-200'
                        }`}>
                          {isCorrect ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                              <span>Correct</span>
                            </>
                          ) : isPartial ? (
                            <>
                              <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                              <span>Partial Credit</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-3.5 h-3.5 text-rose-600" />
                              <span>Needs Review</span>
                            </>
                          )}
                        </span>
                        
                        <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-mono text-[11px] font-bold">
                          {resItem.marks} / {resItem.maxMarks} Marks
                        </span>
                      </div>
                    </div>

                    {/* Question Content */}
                    <div className="py-4">
                      <h4 className="text-sm font-extrabold text-slate-900 leading-snug">
                        {resItem.question}
                      </h4>
                    </div>

                    {/* Compare Answers Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                      {/* Student's Answer */}
                      <div className={`p-4 rounded-xl border text-xs space-y-1.5 ${
                        isCorrect 
                          ? 'bg-emerald-50/60 border-emerald-200 text-emerald-950' 
                          : 'bg-rose-50/60 border-rose-200 text-rose-950'
                      }`}>
                        <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px] text-slate-500">
                          <span>Your Submission:</span>
                        </div>
                        <p className="font-semibold text-xs leading-relaxed">
                          {resItem.userAnswerText || 'No answer submitted'}
                        </p>
                      </div>

                      {/* Correct / Expected Solution */}
                      <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/60 text-blue-950 text-xs space-y-1.5">
                        <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px] text-blue-700">
                          <Check className="w-3 h-3 text-blue-600" />
                          <span>Correct Solution / Expected Model Answer:</span>
                        </div>
                        <p className="font-semibold text-xs leading-relaxed text-blue-900">
                          {resItem.correctAnswerText || resItem.sampleAnswer}
                        </p>
                      </div>
                    </div>

                    {/* Comprehensive AI Diagnostic Feedback & Explanatory Analysis */}
                    <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                      <div className="flex items-center gap-1.5 font-bold text-slate-800 text-xs">
                        <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                        <span>AI Diagnostic Feedback & Conceptual Analysis:</span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {resItem.feedback || resItem.explanation}
                      </p>

                      {/* Rubric criteria if descriptive */}
                      {resItem.rubric && resItem.rubric.length > 0 && (
                        <div className="pt-2 border-t border-slate-200/60 mt-2">
                          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                            Evaluated Rubric Criteria:
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {resItem.rubric.map((rCrit, cIdx) => (
                              <span key={cIdx} className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] font-medium text-slate-700">
                                ✓ {rCrit}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* 2. ACTIVE TEST TAKING PLAYER (Shown when test generated, before submit) */}
      {/* ------------------------------------------------------------------ */}
      {testSession && !testResult && !isGenerating && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-card space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[11px] font-bold">
                  {testSession.subject || subject}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">
                  {testSession.difficulty || difficulty}
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  {testSession.id}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                {testSession.title}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-xs font-bold text-slate-500">Progress</div>
                <div className="text-sm font-black text-blue-600">
                  {answeredCount} of {testSession.questions?.length || 0} Answered
                </div>
              </div>
              <button
                onClick={handleNewTest}
                className="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-600"
              >
                Back
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-blue-600 h-full transition-all duration-300"
              style={{ width: `${testSession.questions?.length ? (answeredCount / testSession.questions.length) * 100 : 0}%` }}
            />
          </div>

          {/* Questions List */}
          <div className="space-y-6 pt-2">
            {(testSession.questions || []).map((question, index) => {
              const currentAnswer = answers[question.id]
              const isAnswered = currentAnswer !== undefined && currentAnswer !== ''

              return (
                <div 
                  key={question.id || index}
                  className={`p-6 rounded-2xl border transition-all ${
                    isAnswered ? 'border-blue-300 bg-blue-50/20 shadow-xs' : 'border-slate-200 bg-white'
                  }`}
                >
                  {/* Question Info Bar */}
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
                        {index + 1}
                      </span>
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                        {question.type}
                      </span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold font-mono">
                      {question.marks || (question.type === 'Descriptive' ? 5 : 1)} {question.marks === 1 ? 'Mark' : 'Marks'}
                    </span>
                  </div>

                  {/* Question Title */}
                  <h4 className="text-sm sm:text-base font-extrabold text-slate-900 mb-4 leading-relaxed">
                    {question.question}
                  </h4>

                  {/* Input Choices based on Question Type */}
                  {question.type === 'Descriptive' ? (
                    <div className="space-y-2">
                      <textarea
                        rows={4}
                        value={currentAnswer || ''}
                        onChange={(e) => updateAnswer(question.id, e.target.value)}
                        placeholder="Write your detailed answer here. Focus on key mechanisms, trade-offs, and principles..."
                        className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                      />
                      <div className="flex items-center justify-between text-[11px] text-slate-400 font-semibold px-1">
                        <span>Tip: Explain core mechanisms, prerequisites, and mitigations.</span>
                        <span>{String(currentAnswer || '').trim().split(/\s+/).filter(Boolean).length} words</span>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {(question.options || []).map((option, optIdx) => {
                        const isSelected = String(currentAnswer) === String(optIdx)
                        const optionLetter = String.fromCharCode(65 + optIdx)

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() => updateAnswer(question.id, optIdx)}
                            className={`p-4 rounded-xl border text-left transition-all flex items-start gap-3 ${
                              isSelected 
                                ? 'bg-blue-50 border-blue-500 shadow-soft ring-2 ring-blue-500/20' 
                                : 'bg-slate-50/70 border-slate-200 hover:bg-slate-50 hover:border-slate-300'
                            }`}
                          >
                            <span className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 transition-colors ${
                              isSelected ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-700'
                            }`}>
                              {optionLetter}
                            </span>
                            <span className={`text-xs font-semibold leading-relaxed ${
                              isSelected ? 'text-blue-950 font-bold' : 'text-slate-700'
                            }`}>
                              {option}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Submit Action Bar */}
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-500 font-medium">
              {answeredCount === (testSession.questions?.length || 0) ? (
                <span className="text-emerald-700 font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  All questions answered. Ready for automated rubric evaluation.
                </span>
              ) : (
                <span className="text-amber-800 font-semibold">
                  {testSession.questions?.length - answeredCount} question(s) remaining unanswered.
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleSubmitTest}
              disabled={isSubmitting}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs font-bold shadow-lg shadow-emerald-600/20 transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>PrepAI Evaluating Answers & Grading Rubric...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Submit Assessment for AI Evaluation</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* 3. GENERATOR INPUT FORM (Shown when not taking or analyzing a test) */}
      {/* ------------------------------------------------------------------ */}
      {!testSession && !testResult && !isGenerating && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: PrepAI Generator Form */}
          <div className="lg:col-span-8 bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-soft">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 tracking-tight">AI Assessment Generator</h3>
                <p className="text-xs text-slate-500">Convert your source material into test papers with answers and rubrics</p>
              </div>
              <span className="text-xs font-bold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">
                PrepAI Core Engine
              </span>
            </div>

            {/* Input Source Mode Tabs (Upload, Text, Topic, Video) */}
            <div className="mb-6">
              <label className="block text-xs font-bold text-slate-700 mb-2">Select Content Input Mode</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'text', label: 'Type / Paste Text', icon: Type },
                  { id: 'pdf', label: 'Upload PDF / Docx', icon: UploadCloud },
                  { id: 'topic', label: 'Search Topic', icon: Search },
                  { id: 'video', label: 'Video / URL', icon: Video },
                ].map(tab => {
                  const Icon = tab.icon
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center justify-center gap-1.5 ${
                        activeTab === tab.id
                          ? 'border-blue-500 bg-blue-50 text-blue-700 font-bold shadow-sm'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-xs">{tab.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <form onSubmit={handleGenerate} className="space-y-5">
              
              {/* Title & Subject */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Assessment / Paper Title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Subject / Department</label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  >
                    <option>Computer Systems</option>
                    <option>Artificial Intelligence</option>
                    <option>Data Structures and Algorithms</option>
                    <option>Database Management</option>
                    <option>Software Architecture</option>
                  </select>
                </div>
              </div>

              {/* Source Content Input */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  {activeTab === 'pdf' ? 'Course Slides / PDF / Syllabus Document' : activeTab === 'topic' ? 'Curriculum Topic or Key Concept' : activeTab === 'video' ? 'Paste Lecture Video URL (YouTube, Vimeo, LMS)' : 'Paste Lecture Notes / Textbook Content'}
                </label>

                {activeTab === 'pdf' ? (
                  <div className="border-2 border-dashed border-slate-300 rounded-2xl p-8 text-center bg-slate-50/50 hover:bg-slate-50 transition-colors cursor-pointer">
                    <UploadCloud className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                    <div className="text-xs font-bold text-slate-800">Drop PDF or DOCX file here, or browse</div>
                    <div className="text-[11px] text-slate-400 mt-1">Supports course handouts up to 50MB per document</div>
                  </div>
                ) : (
                  <textarea
                    rows={4}
                    value={sourceContent}
                    onChange={(e) => setSourceContent(e.target.value)}
                    placeholder="Paste syllabus text, lecture transcript, or study notes..."
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  />
                )}
              </div>

              {/* Difficulty & Question Count */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Difficulty Tier</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Easy', 'Medium', 'Hard'].map(d => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setDifficulty(d)}
                        className={`py-2 px-3 rounded-xl text-xs font-bold transition-all ${
                          difficulty === d
                            ? d === 'Easy' ? 'bg-emerald-600 text-white shadow-xs' : d === 'Medium' ? 'bg-amber-600 text-white shadow-xs' : 'bg-rose-600 text-white shadow-xs'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Number of Questions</label>
                  <div className="flex gap-2">
                    {['5', '10', '15', '25'].map(cnt => (
                      <button
                        key={cnt}
                        type="button"
                        onClick={() => setQuestionCount(cnt)}
                        className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                          questionCount === cnt
                            ? 'bg-blue-600 text-white shadow-xs'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                        }`}
                      >
                        {cnt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Question Types Checkboxes */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">Question Types to Include</label>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  {[
                    { id: 'MCQ', label: 'Multiple Choice (MCQ)' },
                    { id: 'True/False', label: 'True / False' },
                    { id: 'Descriptive', label: 'Short Descriptive' }
                  ].map(t => {
                    const checked = selectedTypes.includes(t.id)
                    return (
                      <label 
                        key={t.id} 
                        className={`flex items-center gap-2 p-2.5 rounded-xl border cursor-pointer transition-all ${
                          checked ? 'bg-blue-50/80 border-blue-300 text-blue-900 font-bold' : 'border-slate-200 bg-slate-50 text-slate-600'
                        }`}
                      >
                        <input 
                          type="checkbox" 
                          checked={checked} 
                          onChange={() => toggleQuestionType(t.id)} 
                          className="w-3.5 h-3.5 text-blue-600 rounded" 
                        />
                        <span className="text-[11px]">{t.label}</span>
                      </label>
                    )
                  })}
                </div>
              </div>

              {/* Large Blue Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isGenerating}
                  className="w-full py-3.5 px-4 rounded-xl font-bold text-xs text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/25 transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2"
                >
                  <Wand2 className="w-4 h-4" />
                  <span>Generate Assessment with PrepAI ({questionCount} Questions)</span>
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Generation Summary & Rubric Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-soft">
              <h4 className="font-bold text-slate-800 text-sm mb-4">Assessment Specs</h4>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Subject</span>
                  <span className="font-bold text-slate-800">{subject}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Difficulty</span>
                  <span className="font-bold text-amber-700">{difficulty}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Target Question Count</span>
                  <span className="font-bold font-mono text-slate-800">{questionCount} Qs</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Cost</span>
                  <span className="font-bold font-mono text-emerald-600">25 Credits</span>
                </div>
                <div className="flex justify-between pt-2 text-sm font-black text-slate-900">
                  <span>Output Capabilities</span>
                  <span className="text-blue-600">Live Test + Answer Rubric</span>
                </div>
              </div>

              <div className="mt-5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-500 flex items-start gap-2">
                <HelpCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>PrepAI generates full model answers, evaluation rubrics, and diagnostic explanations for every assessment.</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onNavigateToRepository}
              className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-between transition-colors shadow-soft"
            >
              <span>View All Question Papers in Bank</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
