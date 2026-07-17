import { FaShieldHalved, FaHandshakeSimple, FaBoltLightning } from "react-icons/fa6";

const POINTS = [
  {
    icon: FaShieldHalved,
    title: "Honest diagnosis",
    text: "We tell you what's actually wrong and what it truly costs — no padded bills, no surprise parts.",
  },
  {
    icon: FaBoltLightning,
    title: "Quick turnaround",
    text: "Most repairs are done same-day. Builds ship on a schedule you can plan around.",
  },
  {
    icon: FaHandshakeSimple,
    title: "We stand behind it",
    text: "If something we touched acts up, bring it back. Our work comes with real support.",
  },
];

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="wrap about__grid">
        <div className="about__intro">
          <span className="eyebrow">Who We Are</span>
          <h2 className="section-title">
            Technology handled by people who{" "}
            <span className="hi">actually care</span>
          </h2>
          <p className="lead">
            WizarTech Solutions started with a simple idea: tech help in Nairobi
            should be honest, skilled, and easy to reach. Whether you&apos;re a
            student with a dying laptop or a business that needs a whole platform
            built, you get the same straight answers and careful work.
          </p>
        </div>

        <div className="about__points">
          {POINTS.map((p) => {
            const Icon = p.icon;
            return (
              <div className="apoint" key={p.title}>
                <span className="apoint__icon">
                  <Icon />
                </span>
                <div>
                  <h3 className="apoint__title">{p.title}</h3>
                  <p className="apoint__text">{p.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
