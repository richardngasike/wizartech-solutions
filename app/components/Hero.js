import Image from "next/image";
import { FaWrench, FaArrowRightLong } from "react-icons/fa6";
import { CONTACT } from "../data";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__scrim" aria-hidden="true" />

      <div className="wrap hero__inner">
        <div className="hero__copy">
          <span className="hero__tag">Nairobi&apos;s Trusted Tech Partner</span>
          <h1 className="hero__title">
            We <span className="hi">Repair.</span> We{" "}
            <span className="hi">Build.</span> We{" "}
            <span className="hi">Solve.</span>
          </h1>
          <p className="hero__sub">
            From a cracked screen to a full web platform, WizarTech Solutions
            handles the technology so you can get back to what matters. Honest
            diagnosis, fair pricing, work that lasts.
          </p>

          <div className="hero__actions">
            <a href="#contact" className="btn btn-primary">
              Book a Repair <FaWrench />
            </a>
            <a href="#services" className="btn btn-ghost">
              Explore Services <FaArrowRightLong />
            </a>
          </div>

          <p className="hero__phone">
            Or call us now:{" "}
            <a href={`tel:${CONTACT.phone}`}>{CONTACT.phoneDisplay}</a>
          </p>
        </div>

        <div className="hero__badge">
          <Image
            src="/logos/logo1.webp"
            alt="WizarTech Solutions logo"
            width={360}
            height={360}
            priority
            className="hero__badge-img"
          />
        </div>
      </div>

      <div className="hero__ticker" aria-hidden="true">
        <span>Repair</span>
        <i />
        <span>Develop</span>
        <i />
        <span>Solve</span>
        <i />
        <span>Innovate</span>
      </div>
    </section>
  );
}