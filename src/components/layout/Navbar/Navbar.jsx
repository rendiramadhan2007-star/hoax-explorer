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
          className="icon-btn"
          onClick={onToggleTheme}
          aria-label={
            theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'
          }
        >
          {theme === 'light' ? <SunIcon size={18} /> : <MoonIcon size={18} />}
        </button>
      </nav>
    </header>
  )
}
