async function parseError(res, fallback) {
  try {
    const data = await res.json()
    const err = new Error(data.error || fallback)
    err.code = data.code
    return err
  } catch {
    return new Error(fallback)
  }
}

async function postAuth(path, email, password) {
  const res = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
  if (!res.ok) throw await parseError(res, 'Authentication failed')
  return res.json()
}

// Signs in an existing account. If no account exists for this email yet,
// the account is created (sign up) and stored in the database.
export async function loginUser(email, password) {
  try {
    return await postAuth('/api/auth/login', email, password)
  } catch (err) {
    if (err.code === 'NO_ACCOUNT') return postAuth('/api/auth/signup', email, password)
    throw err
  }
}

// Authenticated fetch: attaches the saved token; a rejected token logs the user out.
async function apiFetch(url, options = {}) {
  const token = localStorage.getItem('prepai_token')
  const res = await fetch(url, {
    ...options,
    headers: { ...(options.headers || {}), ...(token ? { Authorization: `Bearer ${token}` } : {}) }
  })
  if (res.status === 401) {
    localStorage.removeItem('prepai_token')
    localStorage.removeItem('prepai_user')
    window.location.reload()
  }
  return res
}

export async function fetchOverview() {
  const res = await apiFetch('/api/overview')
  if (!res.ok) throw new Error('Failed to fetch overview')
  return res.json()
}

export async function fetchRevenueSeries(range = '12M') {
  const res = await apiFetch(`/api/overview/series?range=${range}`)
  if (!res.ok) throw new Error('Failed to fetch series')
  return res.json()
}

export async function fetchAnalytics() {
  const res = await apiFetch('/api/analytics')
  if (!res.ok) throw await parseError(res, 'Failed to fetch analytics')
  return res.json()
}

export async function fetchCredits() {
  const res = await apiFetch('/api/generator/credits')
  if (!res.ok) throw new Error('Failed to fetch credits')
  return res.json()
}

export async function generateTest(payload) {
  const res = await apiFetch('/api/generator/create', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  if (!res.ok) throw await parseError(res, 'Failed to generate test')
  return res.json()
}

export async function fetchTests(query = '', difficulty = 'All') {
  const res = await apiFetch(`/api/tests?q=${encodeURIComponent(query)}&difficulty=${encodeURIComponent(difficulty)}`)
  if (!res.ok) throw new Error('Failed to fetch tests')
  return res.json()
}

export async function fetchTest(id) {
  const res = await apiFetch(`/api/tests/${encodeURIComponent(id)}`)
  if (!res.ok) throw await parseError(res, 'Failed to fetch test')
  return res.json()
}

export async function submitTest(id, answers, startedAt) {
  const res = await apiFetch(`/api/tests/${encodeURIComponent(id)}/submit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ answers, startedAt })
  })
  if (!res.ok) throw await parseError(res, 'Failed to submit test')
  return res.json()
}

export async function fetchAttempts() {
  const res = await apiFetch('/api/attempts')
  if (!res.ok) throw await parseError(res, 'Failed to fetch attempts')
  return res.json()
}

export async function fetchAttempt(id) {
  const res = await apiFetch(`/api/attempts/${encodeURIComponent(id)}`)
  if (!res.ok) throw await parseError(res, 'Failed to fetch attempt')
  return res.json()
}

export async function fetchDiagnostics() {
  const res = await apiFetch('/api/diagnostics')
  if (!res.ok) throw new Error('Failed to fetch diagnostics')
  return res.json()
}

export async function runDiagnosticsAudit() {
  const res = await apiFetch('/api/diagnostics/audit', { method: 'POST' })
  if (!res.ok) throw new Error('Failed to run audit')
  return res.json()
}

export async function fetchMilestones() {
  const res = await apiFetch('/api/milestones')
  if (!res.ok) throw new Error('Failed to fetch milestones')
  return res.json()
}

export async function fetchQuestions(difficulty = 'All') {
  const res = await apiFetch(`/api/questions?difficulty=${difficulty}`)
  if (!res.ok) throw new Error('Failed to fetch questions')
  return res.json()
}

export async function createQuestion(payload) {
  const res = await apiFetch('/api/questions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  if (!res.ok) throw new Error('Failed to create question')
  return res.json()
}
