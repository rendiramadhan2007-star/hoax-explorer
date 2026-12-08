import { useState } from 'react'
import './App.css'

import useTheme from './hooks/useTheme'
import Navbar from './components/layout/Navbar'
import HomePage from './components/home/HomePage'
import HowItWorksPage from './components/how/HowItWorksPage'

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const [page, setPage] = useState('home')

  function goTo(target) {
    return (e) => {
      e.preventDefault()
      setPage(target)
      window.scrollTo(0, 0)
    }
  }

  return (
    <div className={`page ${page === 'how' ? 'page--how' : ''}`}>
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onGoHome={goTo('home')}
        onGoHow={goTo('how')}
      />

      {page === 'home' && <HomePage />}
      {page === 'how' && <HowItWorksPage />}
    </div>
  )
}
