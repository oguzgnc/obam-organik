import { useState, type FormEvent } from 'react'
import { Clock3, Mail, MapPin, Phone } from 'lucide-react'
import { contactPage } from '../data/experiences'
import { site } from '../data/site'
import { usePageMeta } from '../lib/usePageMeta'
import { VisitSection } from '../components/content/VisitSection'

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  usePageMeta(`${contactPage.eyebrow} | ${site.name}`, contactPage.description)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitted(true)
  }

  return (
    <main className="experience-page contact-page">
      <header className="products-heading contact-heading">
        <p className="section-eyebrow">{contactPage.eyebrow}</p>
        <h1>{contactPage.title}</h1>
        <p>{contactPage.description}</p>
      </header>

      <div className="contact-layout">
        <section aria-labelledby="contact-info-heading" className="contact-info">
          <h2 id="contact-info-heading">{site.name}</h2>
          <div className="contact-info__list">
            <p>
              <MapPin aria-hidden="true" size={18} />
              <span>{site.address}</span>
            </p>
            <p>
              <Phone aria-hidden="true" size={18} />
              <span>{site.phone}</span>
            </p>
            <p>
              <Mail aria-hidden="true" size={18} />
              <span>{site.email}</span>
            </p>
            <p>
              <Clock3 aria-hidden="true" size={18} />
              <span>
                {site.hours.map((item) => (
                  <span className="visit-details__hours" key={item.days}>
                    {item.days}: {item.hours}
                  </span>
                ))}
              </span>
            </p>
          </div>
        </section>

        <section aria-labelledby="contact-form-heading" className="contact-form">
          <h2 id="contact-form-heading">{contactPage.formTitle}</h2>
          <form
            onChange={() => setIsSubmitted(false)}
            onSubmit={handleSubmit}
          >
            <label>
              <span>{contactPage.nameLabel}</span>
              <input
                autoComplete="name"
                maxLength={80}
                minLength={2}
                name="name"
                required
                type="text"
              />
            </label>
            <label>
              <span>{contactPage.emailLabel}</span>
              <input
                autoComplete="email"
                name="email"
                required
                type="email"
              />
            </label>
            <label>
              <span>{contactPage.phoneLabel}</span>
              <input
                autoComplete="tel"
                maxLength={20}
                minLength={10}
                name="phone"
                type="tel"
              />
            </label>
            <label>
              <span>{contactPage.messageLabel}</span>
              <textarea maxLength={1200} minLength={10} name="message" required rows={5} />
            </label>
            <button className="button button--primary" type="submit">
              {contactPage.submitLabel}
            </button>
            {isSubmitted && (
              <p aria-live="polite" className="form-feedback" role="status">
                {contactPage.successMessage}
              </p>
            )}
          </form>
        </section>
      </div>
      <VisitSection compact showAction={false} />
    </main>
  )
}
