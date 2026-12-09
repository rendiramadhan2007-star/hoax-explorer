import { useState } from 'react'
import { ShieldIcon } from '../icons'
import './AnalysisResult.css'

function normalizeVerdict(value) {
  const v = String(value || '').toLowerCase()
  if (['supported', 'contradicted', 'unverified', 'mixed'].includes(v)) return v
  return 'unverified'
}

function verdictLabel(verdict) {
  const map = {
    supported: 'Supported',
    contradicted: 'Contradicted',
    unverified: 'Unverified',
    mixed: 'Mixed',
  }
  return map[normalizeVerdict(verdict)] || 'Unverified'
}

function statusFromVerdict(verdict) {
  const v = normalizeVerdict(verdict)
  if (v === 'supported') return 'credible'
  if (v === 'contradicted') return 'not-credible'
  return 'questionable' // mixed / unverified
}

function riskTone(risk) {
  const r = String(risk || '').toLowerCase()
  if (r === 'rendah' || r === 'low') return 'low'
  if (r === 'tinggi' || r === 'high') return 'high'
  return 'medium'
}

function safeText(value, fallback = '-') {
  if (value === null || value === undefined) return fallback
  const s = String(value).trim()
  return s || fallback
}

function safeUrl(url) {
  if (typeof url !== 'string') return ''
  try {
    const u = new URL(url)
    if (u.protocol === 'http:' || u.protocol === 'https:') return u.href
  } catch {
    return ''
  }
  return ''
}

function ClaimCard({ claim, index }) {
  const [copied, setCopied] = useState(false)
  const v = normalizeVerdict(claim.verdict)
  const sources = Array.isArray(claim.sources) ? claim.sources : []
  const perbandingan =
    claim.perbandingan && typeof claim.perbandingan === 'object' ? claim.perbandingan : {}
  const clarification = safeText(claim.pesan_klarifikasi, '')

  async function handleCopy() {
    if (!clarification || clarification === '-') return
    try {
      await navigator.clipboard.writeText(clarification)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = clarification
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <li key={`${index}-${safeText(claim.claim, 'claim')}`} className="result__claim-card">
      <div className="result__claim-head">
        <span className={`result__verdict-pill result__verdict-pill--${v}`}>
          {verdictLabel(v)}
        </span>
        <div className="result__claim-tags">
          <span className="result__tag">{safeText(claim.kategori, 'Umum')}</span>
          <span className={`result__tag result__tag--risk-${riskTone(claim.tingkat_risiko)}`}>
            Risiko: {safeText(claim.tingkat_risiko, 'Sedang')}
          </span>
        </div>
      </div>

      <p className="result__claim-text">{safeText(claim.claim, '(Klaim tidak tersedia)')}</p>

      <div className="result__claim-block">
        <span className="result__claim-label">Penjelasan</span>
        <p className="result__claim-body">{safeText(claim.explanation, 'Tidak ada penjelasan.')}</p>
      </div>

      <div className="result__compare">
        <div className="result__claim-block result__claim-block--hoax">
          <span className="result__claim-label">Klaim beredar</span>
          <p className="result__claim-body result__claim-body--hoax">
            {safeText(perbandingan.klaim_beredar, '-')}
          </p>
        </div>
        <div className="result__claim-block result__claim-block--fact">
          <span className="result__claim-label">Fakta sebenarnya</span>
          <p className="result__claim-body result__claim-body--fact">
            {safeText(perbandingan.fakta_sebenarnya, '-')}
          </p>
        </div>
      </div>

      <div className="result__claim-block result__claim-block--clarify">
        <div className="result__claim-label-row">
          <span className="result__claim-label">Pesan klarifikasi</span>
          <button
            type="button"
            className={`result__copy-btn ${copied ? 'is-copied' : ''}`}
            onClick={handleCopy}
            disabled={!clarification || clarification === '-'}
            aria-label="Salin pesan klarifikasi"
          >
            {copied ? 'Tersalin' : 'Salin'}
          </button>
        </div>
        <p className="result__claim-body result__claim-body--muted result__claim-body--clarify">
          {safeText(claim.pesan_klarifikasi, 'Tidak ada pesan klarifikasi.')}
        </p>
      </div>

      <details className="result__sources">
        <summary className="result__sources-summary">Sumber ({sources.length})</summary>
        {sources.length === 0 ? (
          <p className="result__sources-empty">Tidak ada sumber.</p>
        ) : (
          <ul className="result__source-list">
            {sources.map((s, si) => {
              const source = s && typeof s === 'object' ? s : {}
              const link = safeUrl(source.url)
              const evidence =
                source.evidence && typeof source.evidence === 'object' ? source.evidence : null
              return (
                <li key={`${si}-${safeText(source.title, 'source')}`} className="result__source-item">
                  <div className="result__source-top">
                    {link ? (
                      <a
                        className="result__source-title"
                        href={link}
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        {safeText(source.title, link)}
                      </a>
                    ) : (
                      <span className="result__source-title">
                        {safeText(source.title, 'Sumber tanpa judul')}
                      </span>
                    )}
                    {source.score !== undefined && source.score !== null && (
                      <span className="result__source-score">
                        Skor:{' '}
                        {Number(source.score).toFixed
                          ? Number(source.score).toFixed(2)
                          : String(source.score)}
                      </span>
                    )}
                  </div>
                  <p className="result__source-meta">
                    {safeText(source.evidenceRelation, 'evidence')}
                    {source.publishedAt ? ` • ${safeText(source.publishedAt)}` : ''}
                  </p>
                  {source.reason && <p className="result__source-reason">{safeText(source.reason)}</p>}
                  {evidence?.quote && (
                    <blockquote className="result__source-quote">“{safeText(evidence.quote)}”</blockquote>
                  )}
                </li>
              )
            })}
          </ul>
        )}
      </details>
    </li>
  )
}

export default function AnalysisResult({ data, onAnalyzeNew }) {
  const safeData = data && typeof data === 'object' ? data : {}
  const summary = safeData.summary && typeof safeData.summary === 'object' ? safeData.summary : {}
  const counts = summary.counts && typeof summary.counts === 'object' ? summary.counts : {}

  const overallVerdict = normalizeVerdict(summary.overallVerdict)
  const overallRisk = safeText(summary.overallRisk, 'Sedang')
  const status = statusFromVerdict(overallVerdict)
  const totalClaims = Number.isFinite(Number(safeData.totalClaims))
    ? Number(safeData.totalClaims)
    : Array.isArray(safeData.results)
      ? safeData.results.length
      : 0

  const results = Array.isArray(safeData.results) ? safeData.results : []
  const inputType = safeText(safeData.inputType || (safeData.originalUrl ? 'url' : 'text'), 'text')
  const originalUrl = typeof safeData.originalUrl === 'string' ? safeData.originalUrl.trim() : ''
  const message =
    totalClaims === 0
      ? 'Tidak ada klaim yang dapat dianalisis dari konten yang dikirim.'
      : `Ditemukan ${totalClaims} klaim yang dianalisis.`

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
            {verdictLabel(overallVerdict)}
          </span>
          <p className="result__banner-desc">{message}</p>
        </div>

        <div className="result__banner-right">
          <span className="result__score">{overallRisk}</span>
          <span className="result__score-label">Overall Risk</span>
        </div>
      </div>

      <div className="result__meta">
        <p className="result__meta-text">
          Ringkasan hasil analisis untuk input {safeText(inputType)}.
          {originalUrl ? ` ${originalUrl}` : ''}
          {safeData.cached ? ' (hasil cache)' : ''}
        </p>
      </div>

      {(() => {
        const supported = Number(counts.supported) || 0
        const contradicted = Number(counts.contradicted) || 0
        const mixed = Number(counts.mixed) || 0
        const unverified = Number(counts.unverified) || 0
        const sum = supported + contradicted + mixed + unverified
        const pct = (n) => (sum > 0 ? (n / sum) * 100 : 0)
        const verdicts = [
          { key: 'supported', label: 'Supported', value: supported },
          { key: 'contradicted', label: 'Contradicted', value: contradicted },
          { key: 'mixed', label: 'Mixed', value: mixed },
          { key: 'unverified', label: 'Unverified', value: unverified },
        ]

        return (
          <div className="result__overview" aria-label="Ringkasan klaim">
            <div className="result__overview-top">
              <div className="result__overview-stat">
                <span className="result__overview-value">{totalClaims}</span>
                <span className="result__overview-label">Total klaim</span>
              </div>
              <div className="result__overview-stat">
                <span className={`result__overview-value result__overview-value--risk-${riskTone(overallRisk)}`}>
                  {overallRisk}
                </span>
                <span className="result__overview-label">Tingkat risiko</span>
              </div>
              <div className="result__overview-stat result__overview-stat--end">
                <span className={`result__cache-pill ${safeData.cached ? 'is-cached' : ''}`}>
                  {safeData.cached ? 'Dari cache' : 'Analisis baru'}
                </span>
                <span className="result__overview-label">Status proses</span>
              </div>
            </div>

            <div className="result__verdict-bar" role="img" aria-label="Distribusi verdict klaim">
              {sum === 0 ? (
                <span className="result__verdict-seg result__verdict-seg--empty" style={{ width: '100%' }} />
              ) : (
                verdicts
                  .filter((v) => v.value > 0)
                  .map((v) => (
                    <span
                      key={v.key}
                      className={`result__verdict-seg result__verdict-seg--${v.key}`}
                      style={{ width: `${pct(v.value)}%` }}
                      title={`${v.label}: ${v.value}`}
                    />
                  ))
              )}
            </div>

            <ul className="result__verdict-legend">
              {verdicts.map((v) => (
                <li key={v.key} className={`result__verdict-chip result__verdict-chip--${v.key}`}>
                  <span className="result__verdict-dot" aria-hidden="true" />
                  <span className="result__verdict-name">{v.label}</span>
                  <span className="result__verdict-count">{v.value}</span>
                </li>
              ))}
            </ul>
          </div>
        )
      })()}

      <div className="result__breakdown">
        <h2 className="result__breakdown-title">Detail klaim</h2>

        {results.length === 0 ? (
          <p className="result__empty">
            Tidak ada detail klaim untuk ditampilkan. Coba kirim teks/URL/gambar yang berisi klaim
            yang lebih jelas.
          </p>
        ) : (
          <ul className="result__claims">
            {results.map((item, index) => (
              <ClaimCard
                key={`${index}-${safeText(item?.claim, 'claim')}`}
                claim={item && typeof item === 'object' ? item : {}}
                index={index}
              />
            ))}
          </ul>
        )}
      </div>

      <div className="result__actions result__actions--single">
        <button type="button" className="result__btn result__btn--primary" onClick={onAnalyzeNew}>
          Analyze New Content
        </button>
      </div>
    </section>
  )
}

