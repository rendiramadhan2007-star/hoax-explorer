import './LoadingState.css'

export default function LoadingState({
  title = 'LOADING...',
  subtitle = 'Please wait while we process your request.',
  fullscreen = false,
}) {
  return (
    <div
      className={`loading-screen ${fullscreen ? 'loading-screen--fullscreen' : ''}`}
      role="status"
      aria-live="polite"
    >
      <div className="loading-screen__spinner" aria-hidden="true" />
      <p className="loading-screen__title">{title}</p>
      <p className="loading-screen__subtitle">{subtitle}</p>
    </div>
  )
}
