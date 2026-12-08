import { useState } from 'react'
import Hero from '../Hero'
import Features from '../Features'
import LoadingState from '../../common'
import AnalysisResult from '../../result'
import { verifyContent } from '../../../services/api'
import './HomePage.css'

export default function HomePage() {
  const [status, setStatus] = useState('idle') // 'idle' | 'loading' | 'success' | 'error'
  const [message, setMessage] = useState('')
  const [resultData, setResultData] = useState(null)

  async function handleVerify({ type, value }) {
    setStatus('loading')
    setMessage('')

    try {
      const result = await verifyContent({ type, value })
      setResultData(result)
      setStatus('success')
    } catch (error) {
      setStatus('error')
      setMessage(error.message || 'Something went wrong. Please try again.')
    }
  }

  function handleReset() {
    setStatus('idle')
    setMessage('')
    setResultData(null)
  }

  if (status === 'success' && resultData) {
    return (
      <main>
        <AnalysisResult
          data={resultData}
          onAnalyzeNew={handleReset}
          onViewReport={() => alert('Full Report frame belum dihubungkan.')}
        />
      </main>
    )
  }

  return (
    <main>
      {status === 'loading' && <LoadingState fullscreen />}

      <Hero onVerify={handleVerify} />

      {status === 'error' && message && (
        <p className="home-feedback home-feedback--error" role="status">
          {message}
        </p>
      )}

      <Features />
    </main>
  )
}
