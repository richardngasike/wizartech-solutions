import {
  FaMobileScreenButton,
  FaLaptopMedical,
  FaGlobe,
  FaCode,
  FaGears,
  FaCartShopping,
} from "react-icons/fa6";
import { SERVICES } from "../data";

const ICONS = {
  FaMobileScreenButton,
  FaLaptopMedical,
  FaGlobe,
  FaCode,
  FaGears,
  FaCartShopping,
};

export default function Services() {
  return (
    <section className="section services" id="services">
      <div className="wrap">
        <div className="services__head">
          <div>
            <span className="eyebrow">What We Do</span>
            <h2 className="section-title">
              Six ways we keep you <span className="hi">running</span>
            </h2>
          </div>
          <p className="lead">
            One partner for the whole stack of everyday tech problems — the
            hardware in your hand, the software on your desk, and the products
            you want to build or buy.
          </p>
        </div>

        <div className="services__grid">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <article className="scard" key={s.id}>
                <span className="scard__num">{String(i + 1).padStart(2, "0")}</span>
                <span className="scard__icon">
                  <Icon />
                </span>
                <h3 className="scard__title">{s.title}</h3>
                <p className="scard__blurb">{s.blurb}</p>
                <a href="#contact" className="scard__link">
                  Request this &rarr;
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
