import { STEPS } from '../../../data/howContent'
import './HowItWorksPage.css'

export default function HowItWorksPage() {
  return (
    <main className="how-it-works">
      <section className="how-hero">
        <span className="how-hero__badge">How It Works</span>

        <h1 className="how-hero__title">
          How <span className="how-hero__accent">Hoax Explorer</span> Works
        </h1>

        <p className="how-hero__subtitle">
          A simple, AI-powered process to help you identify misinformation and
          make informed decisions.
        </p>
      </section>

      <section className="how-steps">
        {STEPS.map(({ number, Icon: StepIcon, title, description }) => (
          <article className="how-card" key={number}>
            <span className="how-card__number" aria-hidden="true">
              {number}
            </span>

            <div className="how-card__top">
              <span className="how-card__icon">
                <StepIcon size={26} />
              </span>
            </div>

            <h2 className="how-card__title">{title}</h2>
            <p className="how-card__description">{description}</p>
          </article>
        ))}
      </section>

      <footer className="how-footer">
        <p>
          Think Before You Believe.
          <span>Verify Before You Share.</span>
        </p>
      </footer>
    </main>
  )
}
