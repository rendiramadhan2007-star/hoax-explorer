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
    // cegah double-submit
    if (status === 'loading') return

    setStatus('loading')
    setMessage('')

    try {
      const data = await verifyContent(type, value)
      setResultData(data && typeof data === 'object' ? data : { results: [], summary: {} })
      setStatus('success')
    } catch (error) {
      const msg =
        error instanceof Error && error.message
          ? error.message
          : 'Terjadi kesalahan. Silakan coba lagi.'
      setStatus('error')
      setMessage(msg)
    }
  }

  function handleReset() {
    setStatus('idle')
    setMessage('')
    setResultData(null)
  }

  if (status === 'success' && resultData) {
    return (
      <main className="home-page">
        <AnalysisResult data={resultData} onAnalyzeNew={handleReset} />
      </main>
    )
  }

  return (
    <main className="home-page">
      {status === 'loading' && (
        <LoadingState
          fullscreen
          title="MENGANALISIS..."
          subtitle="AI sedang memeriksa klaim dan sumber. Proses ini bisa memakan waktu 7–20 detik saat cache MISS."
        />
      )}

      <Hero onVerify={handleVerify} loading={status === 'loading'} />

      {status === 'error' && message && (
        <p className="home-feedback home-feedback--error" role="alert">
          {message}
        </p>
      )}

      <Features />
    </main>
  )
}
