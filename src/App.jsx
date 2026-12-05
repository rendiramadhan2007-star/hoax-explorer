import { useEffect, useState } from 'react'
import './App.css'

//Icons (inline SVG, no extra dependency)
function Icon({ size = 14, children }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

const LinkIcon = (p) => (
  <Icon {...p}>
    <path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.7 1.7" />
    <path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.7-1.7" />
  </Icon>
)
const TextIcon = (p) => (
  <Icon {...p}>
    <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
    <path d="M14 3v6h6M8 13h8M8 17h5" />
  </Icon>
)
const ImageIcon = (p) => (
  <Icon {...p}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <circle cx="9" cy="9" r="2" />
    <path d="m21 15-4-4L5 21" />
  </Icon>
)
const ShieldIcon = (p) => (
  <Icon {...p}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </Icon>
)
const InfoIcon = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-4M12 8h.01" />
  </Icon>
)
const CheckCircleIcon = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="m8 12 3 3 5-6" />
  </Icon>
)
const AlertIcon = (p) => (
  <Icon {...p}>
    <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
    <path d="M12 9v4M12 17h.01" />
  </Icon>
)
const SunIcon = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </Icon>
)
const MoonIcon = (p) => (
  <Icon {...p}>
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </Icon>
)

//Content
const TABS = [
  { id: 'url', label: 'URL', Icon: LinkIcon, hint: 'Paste a news article or social media link' },
  { id: 'text', label: 'Text', Icon: TextIcon, hint: 'Paste the headline or message you want to check' },
  { id: 'image', label: 'Image', Icon: ImageIcon, hint: 'Upload a screenshot of the news or message' },
]

const FEATURES = [
  {
    Icon: CheckCircleIcon,
    tone: 'ok',
    title: 'Global Source Analysis',
    text: 'Cross-references claims with thousands of verified news sources worldwide.',
  },
  {
    Icon: AlertIcon,
    tone: 'warn',
    title: 'Bias & Sentiment Check',
    text: 'Identifies political bias, clickbait, and emotional manipulation tactics.',
  },
  {
    Icon: InfoIcon,
    tone: 'info',
    title: 'Screenshot OCR',
    text: 'Upload an image or message screenshot and our AI will extract and verify the text.',
  },
]

//App
export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') || 'light'
    } catch {
      return 'light'
    }
  })
  const [tab, setTab] = useState('url')
  const [url, setUrl] = useState('')
  const [text, setText] = useState('')
  const [file, setFile] = useState(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch {
      //storage unavailable, ignore
    }
  }, [theme])

  const active = TABS.find((t) => t.id === tab)

  function handleSubmit(e) {
    e.preventDefault()
    // TODO: kirim ke API verifikasi 
    const payload = tab === 'url' ? url : tab === 'text' ? text : file
    console.log('Verify:', tab, payload)
  }

  return (
    <div className="page">
      <header className="nav">
        <a className="nav__brand" href="/">Hoax Explorer</a>
        <nav className="nav__right">
          <a className="nav__link" href="#how-it-works">How It Works</a>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {theme === 'light' ? <SunIcon size={18} /> : <MoonIcon size={18} />}
          </button>
        </nav>
      </header>

      <main>
        <section className="hero">
          <span className="badge">
            <ShieldIcon size={11} />
            AI-Powered Truth Verification
          </span>
          <h1 className="hero__title">
            Don&rsquo;t Just Read the News
            <span className="hero__accent">Verify It.</span>
          </h1>
          <p className="hero__sub">
            Explore the truth behind the headlines with AI-powered news verification.
          </p>

          <form className="verify" onSubmit={handleSubmit}>
            <div className="tabs" role="tablist" aria-label="Input type">
              {TABS.map(({ id, label, Icon: TabIcon }) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={tab === id}
                  className={`tab ${tab === id ? 'tab--active' : ''}`}
                  onClick={() => setTab(id)}
                >
                  <TabIcon size={12} />
                  {label}
                </button>
              ))}
            </div>

            <p className="verify__hint">
              <InfoIcon size={11} />
              {active.hint}
            </p>

            <div className="verify__row">
              {tab === 'url' && (
                <input
                  className="field"
                  type="url"
                  placeholder="https://example.com/news-article"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  aria-label="News URL"
                  required
                />
              )}
              {tab === 'text' && (
                <textarea
                  className="field field--area"
                  rows={3}
                  placeholder="Paste the news text here"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  aria-label="News text"
                  required
                />
              )}
              {tab === 'image' && (
                <input
                  className="field"
                  type="file"
                  accept="image/*"
                  onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                  aria-label="Screenshot"
                  required
                />
              )}
              <button className="btn" type="submit">Verify</button>
            </div>
          </form>
        </section>

        <section className="features" id="how-it-works">
          {FEATURES.map(({ Icon: FeatureIcon, tone, title, text: desc }) => (
            <article className="feature" key={title}>
              <span className={`feature__icon feature__icon--${tone}`}>
                <FeatureIcon size={16} />
              </span>
              <h3 className="feature__title">{title}</h3>
              <p className="feature__text">{desc}</p>
            </article>
          ))}
        </section>
      </main>
    </div>
  )
}