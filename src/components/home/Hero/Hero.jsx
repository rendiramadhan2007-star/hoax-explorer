import { ShieldIcon } from '../../icons'
import VerifyForm from '../VerifyForm'
import './Hero.css'

export default function Hero({ onVerify, loading = false }) {
  return (
    <section className="hero">
      <span className="badge">
        <ShieldIcon size={14} />
        AI-Powered Truth Verification
      </span>

      <h1 className="hero__title">
        Don&rsquo;t Just Read the News
        <span className="hero__accent">Verify It.</span>
      </h1>

      <p className="hero__sub">
        Explore the truth behind the headlines with AI-powered news verification.
      </p>

      <VerifyForm onVerify={onVerify} loading={loading} />
    </section>
  )
}
