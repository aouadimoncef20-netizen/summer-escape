import { home, ratings } from '../../data/site';
import TestimonialCard from '../TestimonialCard';
import RatingsBar from '../RatingsBar';
import SectionHeading from '../SectionHeading';
import StaggerReveal from '../StaggerReveal';

export default function TestimonialsSection() {
  return (
    <section className="section bg-surface-low">
      <div className="container">
        <SectionHeading eyebrow={home.testimonials.eyebrow} title={home.testimonials.title} />
        <RatingsBar {...ratings} />
        <StaggerReveal stagger={150} className="grid-3 mt-14" asList>
          {home.testimonials.items.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
