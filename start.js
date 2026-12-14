import { spawn } from 'child_process'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

console.log('\n======================================================')
console.log('🚀 Starting PrepAI Full-Stack (Backend + Frontend)')
console.log('======================================================\n')

// 1. Start Express Backend on port 5000
const backend = spawn('node', ['server/index.js'], {
  cwd: __dirname,
  stdio: 'inherit',
  shell: true
})

// 2. Start Vite Frontend on port 3000
const frontend = spawn('npx', ['vite', '--port', '3000', '--host'], {
  cwd: __dirname,
  stdio: 'inherit',
  shell: true
})

process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down servers...')
  backend.kill()
  frontend.kill()
  process.exit()
})
