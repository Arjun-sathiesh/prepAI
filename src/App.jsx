import React, { useState, useEffect } from 'react'
import Sidebar from './components/common/Sidebar'
import Header from './components/common/Header'

// Views
import LandingView from './components/views/LandingView'
import OverviewView from './components/views/OverviewView'
import TestGeneratorView from './components/views/TestGeneratorView'
import AssessmentsRepoView from './components/views/AssessmentsRepoView'
import DiagnosticsView from './components/views/DiagnosticsView'
import MilestonesView from './components/views/MilestonesView'
import ExamScheduleView from './components/views/ExamScheduleView'

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return Boolean(localStorage.getItem('prepai_token'))
  })
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('prepai_user') || 'null')
    } catch {
      return null
    }
  })
  const [currentView, setCurrentView] = useState('overview')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [selectedTestToTake, setSelectedTestToTake] = useState(null)

  const handleLoginSuccess = (user) => {
    setCurrentUser(user)
    setIsAuthenticated(true)
    setCurrentView('overview')
  }

  const handleLogout = () => {
    localStorage.removeItem('prepai_token')
    localStorage.removeItem('prepai_user')
    setIsAuthenticated(false)
    setCurrentUser(null)
  }

  const handleTakeTest = (test) => {
    setSelectedTestToTake(test)
    setCurrentView('generator')
  }

  // Page background color for each section
  const getPageBgClass = () => {
    switch (currentView) {
      case 'overview':
        // Soft Blue
        return 'bg-[#DCE8FB]'
      case 'generator':
        // Soft Rose
        return 'bg-[#FBE4EE]'
      case 'repository':
        // Soft Lavender
        return 'bg-[#E6E0FA]'
      case 'diagnostics':
        // Teal Mint
        return 'bg-[#D3F0EA]'
      case 'milestones':
        // Sage Green
        return 'bg-[#D5EBDC]'
      case 'calendar':
        // Warm Peach
        return 'bg-[#FDEFD2]'
      default:
        return 'bg-[#DCE8FB]'
    }
  }

  // -------------------------------------------------------------
  // If user is not authenticated -> Render dedicated Standalone Login Page
  // -------------------------------------------------------------
  if (!isAuthenticated) {
    return <LandingView onLoginSuccess={handleLoginSuccess} />
  }

  // -------------------------------------------------------------
  // Inside the website (after login) -> Full Dashboard Layout
  // -------------------------------------------------------------
  const renderCurrentView = () => {
    switch (currentView) {
      case 'overview':
        return (
          <OverviewView 
            user={currentUser} 
            onNavigateToGenerator={() => {
              setSelectedTestToTake(null)
              setCurrentView('generator')
            }} 
          />
        )
      case 'generator':
        return (
          <TestGeneratorView 
            initialTest={selectedTestToTake}
            onNavigateToRepository={() => setCurrentView('repository')} 
            onNavigateToDiagnostics={() => setCurrentView('diagnostics')}
          />
        )
      case 'repository':
        return <AssessmentsRepoView onTakeTest={handleTakeTest} />
      case 'diagnostics':
        return <DiagnosticsView />
      case 'milestones':
        return <MilestonesView />
      case 'calendar':
        return <ExamScheduleView />
      default:
        return (
          <OverviewView 
            user={currentUser} 
            onNavigateToGenerator={() => {
              setSelectedTestToTake(null)
              setCurrentView('generator')
            }} 
          />
        )
    }
  }

  return (
    <div className={`min-h-screen flex font-sans antialiased text-slate-800 ${getPageBgClass()}`}>
      
      {/* Sidebar navigation */}
      <Sidebar
        currentView={currentView}
        setCurrentView={setCurrentView}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
        onLogout={handleLogout}
        user={currentUser}
      />

      {/* Main Content Area with a background color per page */}
      <div className={`flex-1 flex flex-col min-w-0 h-screen overflow-y-auto ${getPageBgClass()}`}>
        
        {/* Top Header */}
        <Header
          currentView={currentView}
          setCurrentView={setCurrentView}
          onLogout={handleLogout}
        />


        {/* Active View Component */}
        <main className={`flex-1 ${getPageBgClass()}`}>
          {renderCurrentView()}
        </main>
      </div>

    </div>
  )
}
