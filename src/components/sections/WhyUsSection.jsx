import { home } from '../../data/site';
import SectionHeading from '../SectionHeading';
import Tilt from '../Tilt';
import Reveal from '../Reveal';
import StaggerReveal from '../StaggerReveal';

export default function WhyUsSection() {
  return (
    <section className="section bg-bg">
      <div className="container">
        <SectionHeading eyebrow={home.whyUs.eyebrow} title={home.whyUs.title} />
        <StaggerReveal stagger={120} direction="up" className="grid-4 mt-14">
          {home.whyUs.items.map((item) => (
            <Tilt key={item.title} max={5}>
              <Reveal animation="slideIn">
                <div
                  className="card p-32 text-center card-lift h-full"
                >
                  <span
                    className="ms ms-fill text-[40px] text-primary bg-surface-low rounded-full p-[18px] mb-5 inline-block"
                  >
                    {item.icon}
                  </span>
                  <h3 className="font-headline-md mb-2.5">{item.title}</h3>
                  <p className="text-muted text-[15px]">{item.text}</p>
                </div>
              </Reveal>
            </Tilt>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
