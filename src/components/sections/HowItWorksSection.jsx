import { home } from '../../data/site';
import SectionHeading from '../SectionHeading';
import Reveal from '../Reveal';

export default function HowItWorksSection() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading eyebrow={home.howItWorks.eyebrow} title={home.howItWorks.title} />
        <div className="journey mt-[72px]">
          <div className="journey-line" aria-hidden="true" />
          <span className="ms journey-plane" aria-hidden="true">flight</span>
          <div className="journey-steps">
            {home.howItWorks.steps.map((s, i) => (
              <Reveal key={s.title} animation="fadeUp" delay={i * 150}>
                <div className="journey-step">
                  <div className="journey-node">
                    <span className="ms text-[40px]">{s.icon}</span>
                    <span className="journey-num">{i + 1}</span>
                  </div>
                  <div className="journey-card">
                    <h3 className="font-headline-md text-lg">{s.title}</h3>
                    <p className="text-muted text-xs mt-1.5">{s.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
