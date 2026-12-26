import { ArrowUpRight, Clock3, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { site } from '../../data/site'
import { Logo } from './Logo'

const currentYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand-column">
          <Link aria-label="OBAM ORGANİK ana sayfa" to="/">
            <Logo className="site-footer__logo" />
          </Link>
          <p>
            Doğal lezzetleri, iyi yaşamı ve paylaşmaya değer sofraları bir araya
            getiriyoruz.
          </p>
          <div className="site-footer__socials">
            {site.socialLinks.map((item) => (
              <a
                href={item.href}
                key={item.label}
                rel="noreferrer"
                target="_blank"
              >
                {item.label}
                <ArrowUpRight aria-hidden="true" size={14} />
              </a>
            ))}
          </div>
        </div>

        <div className="site-footer__details">
          <h2>Mağazamız</h2>
          <p>
            <MapPin aria-hidden="true" size={17} />
            <span>{site.address}</span>
          </p>
          <p>
            <Clock3 aria-hidden="true" size={17} />
            <span>
              {site.hours.map((item) => (
                <span className="site-footer__hours" key={item.days}>
                  {item.days}: {item.hours}
                </span>
              ))}
            </span>
          </p>
        </div>

        <div className="site-footer__legal">
          <h2>Yasal Bilgilendirme</h2>
          {site.legalLinks.map((item) => (
            <Link key={item.label} to={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="site-footer__bottom">
        <p>© {currentYear} OBAM ORGANİK. Tüm hakları saklıdır.</p>
        <p>Doğaya ve sofranıza özenle.</p>
      </div>
    </footer>
  )
}
