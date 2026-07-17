import Image from "next/image";
import { FaPhone, FaEnvelope, FaWhatsapp } from "react-icons/fa6";
import { CONTACT, SERVICES } from "../data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div className="footer__brand">
          <Image
            src="/logos/logo1.webp"
            alt="WizarTech Solutions"
            width={54}
            height={54}
            className="footer__logo"
          />
          <p className="footer__tagline">
            Your trusted technology partner in Nairobi. Repair, develop, solve,
            innovate.
          </p>
        </div>

        <div className="footer__col">
          <h4>Services</h4>
          <ul>
            {SERVICES.map((s) => (
              <li key={s.id}>
                <a href="#services">{s.title}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>Reach Us</h4>
          <ul>
            <li>
              <a href={`tel:${CONTACT.phone}`}>
                <FaPhone /> {CONTACT.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/${CONTACT.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp /> WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`}>
                <FaEnvelope /> {CONTACT.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bar">
        <div className="wrap footer__bar-inner">
          <span>&copy; {year} WizarTech Solutions. All rights reserved.</span>
          <span className="footer__slogan">
            Repair &bull; Develop &bull; Solve &bull; Innovate
          </span>
        </div>
      </div>
    </footer>
  );
}
