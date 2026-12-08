import { FEATURES } from '../../../data/homeContent'
import './Features.css'

export default function Features() {
  return (
    <section className="features">
      {FEATURES.map(({ Icon: FeatureIcon, tone, title, text }) => (
        <article className="feature" key={title}>
          <span className={`feature__icon feature__icon--${tone}`}>
            <FeatureIcon size={16} />
          </span>

          <h3 className="feature__title">{title}</h3>
          <p className="feature__text">{text}</p>
        </article>
      ))}
    </section>
  )
}
