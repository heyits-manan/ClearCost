import React from 'react';

export const ProblemSection = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-mono font-bold mb-8 gradient-text">
          Your Cloud Bill Shouldn't Be a Mystery.
        </h2>
        
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
          Stop wasting hours trying to understand complex billing dashboards. Stop the fear of 
          waking up to a massive, unexpected bill from a rogue script or resource. We built this 
          because we've been there.
        </p>
      </div>
    </section>
  );
};