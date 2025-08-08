import type  { ReactNode } from 'react';

interface SectionProps {
  title: string;
  children: ReactNode;
}

const Section = ({ title, children }: SectionProps) => {
  return (
    <section style={{ marginBottom: '2rem' }}>
      <h2 className="section-title">{title}</h2>
      <div className="section-scroll">{children}</div>
    </section>
  );
};

export default Section;
