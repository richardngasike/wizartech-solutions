import { STEPS } from "../data";

export default function Process() {
  return (
    <section className="section process" id="process">
      <div className="wrap">
        <span className="eyebrow eyebrow--light">Our Promise</span>
        <h2 className="section-title process__title">
          Repair &middot; Develop &middot; Solve &middot;{" "}
          <span className="hi">Innovate</span>
        </h2>

        <div className="process__grid">
          {STEPS.map((step, i) => (
            <div className="pstep" key={step.label}>
              <span className="pstep__index">{i + 1}</span>
              <h3 className="pstep__label">{step.label}</h3>
              <p className="pstep__text">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
