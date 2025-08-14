import React from 'react';
import { Check } from 'lucide-react';

export const PricingSection = () => {
  const plans = [
    {
      name: 'Basic',
      price: 'Free',
      description: 'Perfect for individual developers and small projects',
      features: [
        'Simple cost monitoring across AWS, GCP, Azure',
        'Daily email alerts for spending changes',
        'Basic dashboard with spending overview',
        'Up to 3 connected cloud accounts',
        'Community support'
      ],
      popular: false,
      ctaText: 'Get Started Free'
    },
    {
      name: 'Pro',
      price: '$29',
      period: '/month',
      description: 'For growing teams that need optimization insights',
      features: [
        'Everything in Basic',
        'Cost optimization recommendations',
        'Basic security checks and alerts',
        'Slack & Teams integrations',
        'Unlimited cloud accounts',
        'Priority email support',
        'Advanced filtering and analytics'
      ],
      popular: true,
      ctaText: 'Start Pro Trial'
    },
    {
      name: 'Business',
      price: '$99',
      period: '/month',
      description: 'For enterprises requiring collaboration and compliance',
      features: [
        'Everything in Pro',
        'Team collaboration (invite multiple users)',
        'Advanced reporting and exports',
        'Detailed compliance checks',
        'Custom alert thresholds',
        'Dedicated account manager',
        'SSO integration',
        'API access for custom integrations'
      ],
      popular: false,
      ctaText: 'Contact Sales'
    }
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-mono font-bold mb-6 gradient-text">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Start free and scale as your cloud infrastructure grows. No hidden fees, 
            cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative feature-card ${
                plan.popular 
                  ? 'border-primary/50 bg-card/70 scale-105' 
                  : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-electric text-primary-foreground px-4 py-2 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-mono font-bold mb-2 gradient-text">
                  {plan.name}
                </h3>
                <div className="flex items-baseline justify-center mb-4">
                  <span className="text-4xl font-mono font-bold">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-muted-foreground ml-1">
                      {plan.period}
                    </span>
                  )}
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {plan.description}
                </p>
              </div>

              <div className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground leading-relaxed">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <button 
                className={`w-full py-3 rounded-lg font-medium transition-all duration-300 ${
                  plan.popular
                    ? 'btn-hero'
                    : 'bg-secondary hover:bg-secondary/80 text-secondary-foreground border border-border/50 hover:border-primary/30'
                }`}
              >
                {plan.ctaText}
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground text-sm">
            All plans include 14-day free trial • No credit card required • Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
};