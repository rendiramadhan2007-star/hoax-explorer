import { STEPS } from '../../../data/howContent'
import './HowItWorksPage.css'

export default function HowItWorksPage() {
  return (
    <main className="how-it-works">
      <section className="how-hero">
        <h1 className="how-hero__title">HOW HOAX EXPLORER WORKS</h1>

        <p className="how-hero__subtitle">
          A simple, AI-powered process to help you identify misinformation and
          make informed decisions.
        </p>
      </section>

      <section className="how-steps">
        {STEPS.map(({ number, Icon: StepIcon, title, description }) => (
          <article className="how-card" key={number}>
            <div className="how-card__top">
              <span className="how-card__icon">
                <StepIcon size={24} />
              </span>

              <span className="how-card__number">{number}</span>
            </div>

            <h2 className="how-card__title">{title}</h2>
            <p className="how-card__description">{description}</p>
          </article>
        ))}
      </section>

      <footer className="how-footer">
        <p>
          Think Before Your Believe.
          <span> Verify Before You Share.</span>
        </p>
      </footer>
    </main>
  )
}
