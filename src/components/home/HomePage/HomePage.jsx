import { useState } from 'react'
import Hero from '../Hero'
import Features from '../Features'
import LoadingState from '../../common/LoadingState'
import { verifyContent } from '../../../services/api'
import './HomePage.css'

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(false)
  const [feedback, setFeedback] = useState(null)

  async function handleAnalyze({ type, value }) {
    setIsLoading(true)
    setFeedback(null)

    try {
      const result = await verifyContent({ type, value })
      setFeedback({
        type: 'success',
        text: result?.message ?? 'Content submitted for verification.',
      })
      // TODO: arahkan ke halaman hasil setelah dibuat
    } catch (error) {
      setFeedback({
        type: 'error',
        text: error.message || 'Something went wrong. Please try again.',
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main>
      {isLoading && (
        <LoadingState
          fullscreen
          title="ANALYZING..."
          subtitle="Checking your content against trusted sources."
        />
      )}

      <Hero onAnalyze={handleAnalyze} />

      {feedback && (
        <p
          className={`home-feedback home-feedback--${feedback.type}`}
          role="status"
        >
          {feedback.text}
        </p>
      )}

      <Features />
    </main>
  )
}
