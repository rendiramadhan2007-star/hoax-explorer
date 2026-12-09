import { SunIcon, MoonIcon } from '../../icons'
import './Navbar.css'

export default function Navbar({ theme, onToggleTheme, onGoHome, onGoHow }) {
  return (
    <header className="nav">
      <a className="nav__brand" href="/" onClick={onGoHome}>
        Hoax Explorer
      </a>

      <nav className="nav__right">
        <a className="nav__link" href="#how-it-works" onClick={onGoHow}>
          How It Works
        </a>

        <button
          type="button"
          className="icon-btn theme-toggle"
          onClick={onToggleTheme}
          data-theme={theme}
          aria-label={
            theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'
          }
        >
          <span className="theme-toggle__icon theme-toggle__icon--sun">
            <SunIcon size={20} />
          </span>
          <span className="theme-toggle__icon theme-toggle__icon--moon">
            <MoonIcon size={20} />
          </span>
        </button>
      </nav>
    </header>
  )
}
