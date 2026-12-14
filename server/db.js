import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const DB_FILE = path.join(__dirname, 'data', 'store.json')

const initialData = {
  user: {
    name: 'Prof. Sarah Jenkins',
    email: 'sarah.jenkins@university.edu',
    role: 'Lead Instructor',
    institution: 'Department of Computer Science',
    credits: 850,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop'
  },
  tests: [
    {
      id: 'TEST-1082',
      title: 'Machine Learning & Neural Networks Midterm',
      subject: 'Artificial Intelligence',
      sourceType: 'PDF Upload',
      sourceName: 'Deep_Learning_Ch4_Optimizers.pdf',
      difficulty: 'Medium',
      questionCount: 25,
      createdAt: 'Oct 18, 2026',
      status: 'Ready',
      questions: [
        {
          id: 1,
          type: 'MCQ',
          question: 'Which optimization algorithm adapts learning rates individually for each parameter based on historical gradients?',
          options: ['Stochastic Gradient Descent (SGD)', 'Adam (Adaptive Moment Estimation)', 'Batch Normalization', 'Backpropagation'],
          correct: 1,
          explanation: 'Adam computes adaptive learning rates for each parameter by maintaining exponential moving averages of both gradient and squared gradients.'
        },
        {
          id: 2,
          type: 'True/False',
          question: 'Dropout is applied during both training and inference phases in deep neural networks.',
          options: ['True', 'False'],
          correct: 1,
          explanation: 'False. Dropout is only active during training to prevent co-adaptation; during inference, neuron outputs are scaled.'
        },
        {
          id: 3,
          type: 'Descriptive',
          question: 'Explain the Vanishing Gradient problem in Deep Neural Networks and how ReLU mitigates it.',
          sampleAnswer: 'Vanishing gradient occurs when gradients become exponentially small as they backpropagate through deep layers using sigmoidal activations. ReLU has a constant derivative of 1 for positive inputs, maintaining gradient flow.',
          maxScore: 5
        }
      ]
    },
    {
      id: 'TEST-1081',
      title: 'Operating Systems & Concurrency Quiz',
      subject: 'Computer Systems',
      sourceType: 'Raw Text',
      sourceName: 'Lecture_Notes_Deadlocks.txt',
      difficulty: 'Hard',
      questionCount: 15,
      createdAt: 'Oct 17, 2026',
      status: 'Ready',
      questions: []
    },
    {
      id: 'TEST-1080',
      title: 'Data Structures: Balanced Trees & Heaps',
      subject: 'Algorithms',
      sourceType: 'Topic Search',
      sourceName: 'Topic: AVL Trees and Red-Black Trees',
      difficulty: 'Medium',
      questionCount: 20,
      createdAt: 'Oct 16, 2026',
      status: 'Ready',
      questions: []
    },
    {
      id: 'TEST-1079',
      title: 'Database Systems & SQL Optimization Final',
      subject: 'Databases',
      sourceType: 'PDF Upload',
      sourceName: 'Database_Indexing_B_Trees.pdf',
      difficulty: 'Hard',
      questionCount: 30,
      createdAt: 'Oct 15, 2026',
      status: 'Ready',
      questions: []
    },
    {
      id: 'TEST-1078',
      title: 'Web Architecture & RESTful API Design',
      subject: 'Software Engineering',
      sourceType: 'Video URL',
      sourceName: 'Video: HTTP/3 and Microservices',
      difficulty: 'Easy',
      questionCount: 10,
      createdAt: 'Oct 14, 2026',
      status: 'Ready',
      questions: []
    }
  ],
  analytics: {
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
  },
  diagnostics: {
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
  },
  milestones: [
    { id: 'm-1', title: 'Q4 Final Exam Question Bank (CS301)', percent: 88, status: 'On Track', due: 'Oct 28', tag: 'Curriculum Core', color: 'bg-emerald-500', barBg: 'bg-emerald-100', text: 'text-emerald-700' },
    { id: 'm-2', title: 'Midterm Grading & Rubric Calibration', percent: 100, status: 'Completed', due: 'Oct 15', tag: 'Assessment', color: 'bg-blue-600', barBg: 'bg-blue-100', text: 'text-blue-700' },
    { id: 'm-3', title: 'Bloom\'s Taxonomy Question Balance Audit', percent: 72, status: 'In Review', due: 'Nov 10', tag: 'Quality Assurance', color: 'bg-amber-500', barBg: 'bg-amber-100', text: 'text-amber-800' },
    { id: 'm-4', title: 'Adaptive Diagnostic Practice Quizzes', percent: 45, status: 'In Progress', due: 'Nov 24', tag: 'Personalized AI', color: 'bg-purple-500', barBg: 'bg-purple-100', text: 'text-purple-700' },
  ],
  activities: [
    { id: 'act-1', user: 'Prof. Sarah Jenkins', role: 'Lead Instructor', action: 'generated 25 ML questions from uploaded lecture slides', time: '15m ago', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop' },
    { id: 'act-2', user: 'Dr. David Chen', role: 'Department Head', action: 'approved Blooms Taxonomy alignment for Final Exam Bank', time: '1h ago', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
    { id: 'act-3', user: 'Elena Rostova', role: 'Teaching Assistant', action: 'verified answer keys and distractors for Concurrency Quiz', time: '3h ago', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
    { id: 'act-4', user: 'Marcus Vance', role: 'Lab Coordinator', action: 'scheduled weekly online practice test for Friday cohort', time: '5h ago', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
  ],
  questionsBank: [
    { id: 'Q-401', question: 'What is the time complexity of searching an element in a balanced Binary Search Tree?', type: 'MCQ', difficulty: 'Easy', subject: 'Data Structures', author: 'PrepAI AutoGen', due: 'Oct 20' },
    { id: 'Q-402', question: 'Explain the difference between optimistic and pessimistic concurrency control in transactions.', type: 'Descriptive', difficulty: 'Hard', subject: 'Databases', author: 'Dr. David Chen', due: 'Oct 21' },
    { id: 'Q-403', question: 'In TCP protocol, what is the purpose of the SYN-ACK three-way handshake?', type: 'MCQ', difficulty: 'Medium', subject: 'Networking', author: 'PrepAI AutoGen', due: 'Oct 22' },
    { id: 'Q-404', question: 'Gradient descent is guaranteed to find the global minimum for non-convex functions.', type: 'True/False', difficulty: 'Medium', subject: 'Machine Learning', author: 'Prof. Sarah Jenkins', due: 'Oct 18' },
    { id: 'Q-405', question: 'Define virtual memory and describe how paging prevents external fragmentation.', type: 'Descriptive', difficulty: 'Medium', subject: 'Operating Systems', author: 'Elena Rostova', due: 'Oct 24' },
  ]
}

export function getDb() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.mkdirSync(path.dirname(DB_FILE), { recursive: true })
      fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2), 'utf-8')
      return initialData
    }
    const raw = fs.readFileSync(DB_FILE, 'utf-8')
    return JSON.parse(raw)
  } catch (err) {
    console.error('Error reading db, returning fallback', err)
    return initialData
  }
}

export function saveDb(data) {
  try {
    fs.mkdirSync(path.dirname(DB_FILE), { recursive: true })
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8')
    return true
  } catch (err) {
    console.error('Error saving db', err)
    return false
  }
}
