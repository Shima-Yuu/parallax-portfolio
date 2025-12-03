
import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
}

const Section: React.FC<SectionProps> = ({ children, id, className = "" }) => {
  return (
    <section 
      id={id} 
      className={`relative w-full px-4 md:px-12 py-20 md:py-40 flex flex-col justify-center ${className}`}
    >
      <div className="max-w-7xl mx-auto w-full z-10">
        {children}
      </div>
    </section>
  );
};

export default Section;
