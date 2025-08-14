import React from 'react';
import { WaitlistForm } from './WaitlistForm';

export const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-mono font-bold mb-6 leading-tight">
          <span className="gradient-text">Stop Dreading</span>
          <br />
          Your Cloud Bill.
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed max-w-3xl mx-auto">
          ClearCost is a dead-simple monitor for your AWS, GCP, and Azure spending. 
          Get beautiful dashboards and proactive Slack alerts before costs spiral out of control.
        </p>

        <div className="mb-8">
          <WaitlistForm />
        </div>

        <p className="text-sm text-muted-foreground">
          No spam, ever. Be the first to get access and a lifetime discount.
        </p>

        {/* Subtle glow effect */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-electric opacity-20 blur-3xl rounded-full"></div>
        </div>
      </div>
    </section>
  );
};