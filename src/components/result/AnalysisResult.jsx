import { ShieldIcon } from '../icons'
import { MOCK_RESULTS } from '../../data/mockResults'
import './AnalysisResult.css'

export default function AnalysisResult({
  data = MOCK_RESULTS.credible,
  onAnalyzeNew,
  onViewReport,
}) {
  const {
    status = 'credible',
    label = 'Unknown',
    summary = '',
    score = 0,
    isExample = false,
    metrics,
    breakdown = [],
  } = data

  const {
    credibleSources = 0,
    claimMatches = 0,
    claimsSupported = '0 of 0',
  } = metrics ?? {}

  return (
    <section className={`result result--${status}`} aria-label="Analysis Result">
      <header className="result__header">
        <p className="result__brand">
          <span className="result__brand-accent">Hoax</span> Explorer
        </p>
        <h1 className="result__title">Analysis Complete</h1>
      </header>

      <div className="result__banner">
        <div className="result__banner-left">
          <span className="result__banner-status">
            <ShieldIcon size={16} />
            {label}
          </span>
          <p className="result__banner-desc">{summary}</p>
        </div>

        <div className="result__banner-right">
          <span className="result__score">{score} / 100</span>
          <span className="result__score-label">Trust Score</span>
        </div>
      </div>

      <div className="result__meta">
        <p className="result__meta-text">
          Here&apos;s what we found in your submitted content.
        </p>
        {isExample && <span className="result__pill">Example result</span>}
      </div>

      <div className="result__metrics">
        <div className="result__metric-card">
          <span className="result__metric-value">{credibleSources}</span>
          <span className="result__metric-label">Credible sources</span>
        </div>

        <div className="result__metric-card">
          <span className="result__metric-value">{claimMatches}</span>
          <span className="result__metric-label">Claim matches</span>
        </div>

        <div className="result__metric-card">
          <span className="result__metric-value">{claimsSupported}</span>
          <span className="result__metric-label">Claims supported</span>
        </div>
      </div>

      <div className="result__breakdown">
        <h2 className="result__breakdown-title">Analysis breakdown</h2>
        <ul className="result__breakdown-list">
          {breakdown.map((item) => (
            <li key={item.title} className="result__breakdown-item">
              <div>
                <span className="result__breakdown-name">{item.title}</span>
                <p className="result__breakdown-detail">{item.detail}</p>
              </div>
              <span className="result__badge-status">{item.badge}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="result__actions">
        <button
          type="button"
          className="result__btn result__btn--primary"
          onClick={onAnalyzeNew}
        >
          Analyze New Content
        </button>

        <button
          type="button"
          className="result__btn result__btn--secondary"
          onClick={onViewReport}
        >
          View Full Report
        </button>
      </div>

      {isExample && (
        <p className="result__footnote">
          Illustrative result. No submitted content has been analyzed.
        </p>
      )}
    </section>
  )
}