import { person, sender, tribute } from '../data/siteData'
import '../BirthdayPage.css'

const BirthdayPage = () => (
  <main className="birthday-page">
    <div className="birthday-page__inner">
      <header className="birthday-hero">
        <p className="birthday-hero__kicker">
          <span className="birthday-hero__rule" aria-hidden="true" />
          {tribute.kicker}
          <span className="birthday-hero__rule" aria-hidden="true" />
        </p>

        <p className="birthday-hero__script">{tribute.script}</p>
        <h1 className="birthday-hero__name">{person.name}</h1>

        <div className="birthday-hero__meta">
          <span className="birthday-hero__age" aria-label={`${person.age} years old`}>
            {person.age}
          </span>
          <span className="birthday-hero__meta-text">
            <span className="birthday-hero__date">{person.birthday}</span>
            <span className="birthday-hero__occasion">Twentieth Birthday</span>
          </span>
        </div>

        <p className="birthday-hero__tagline">{tribute.tagline}</p>
      </header>

      <section className="birthday-photos" aria-label="Memories of Karthik and Venku">
        {tribute.photos.map((photo) => (
          <figure className={`birthday-photo birthday-photo--${photo.layout}`} key={photo.src}>
            <div className="birthday-photo__frame">
              <img src={photo.src} alt={photo.alt} />
            </div>
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </section>

      <section className="birthday-letter-wrap" aria-labelledby="letter-title">
        <article className="birthday-letter">
          <p className="birthday-letter__kicker">From {sender.name} to {person.name}</p>
          <h2 className="birthday-letter__title" id="letter-title">{tribute.letterTitle}</h2>

          <p className="birthday-letter__greeting">{tribute.greeting}</p>

          <div className="birthday-letter__body">
            {tribute.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <footer className="birthday-letter__signoff">
            <p className="birthday-letter__closing">{tribute.closing}</p>
            <p className="birthday-letter__signature">{sender.name}</p>
            <p className="birthday-letter__role">{tribute.signatureRole}</p>
          </footer>
        </article>
      </section>

      <footer className="birthday-footer">
        <span className="birthday-footer__script">With love, always</span>
        <p>{tribute.footer}</p>
      </footer>
    </div>
  </main>
)

export default BirthdayPage
