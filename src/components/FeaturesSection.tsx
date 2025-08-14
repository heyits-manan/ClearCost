import React from 'react';
import chartIcon from '@/assets/chart-icon.png';
import bellIcon from '@/assets/bell-icon.png';
import lightbulbIcon from '@/assets/lightbulb-icon.png';

export const FeaturesSection = () => {
  const features = [
    {
      title: 'Unified Dashboard',
      description: 'See your spending across AWS, GCP, and Azure in one clean interface.',
      icon: chartIcon,
    },
    {
      title: 'Smart Alerts',
      description: 'Get proactive alerts in Slack or email when costs spike unexpectedly.',
      icon: bellIcon,
    },
    {
      title: 'Actionable Insights',
      description: "We'll find your unused resources and suggest simple ways to save money.",
      icon: lightbulbIcon,
    },
  ];

  return (
    <section id="features" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="feature-card text-center">
              <div className="w-16 h-16 mx-auto mb-6 relative">
                <img 
                  src={feature.icon} 
                  alt={feature.title}
                  className="w-full h-full object-contain"
                />
              </div>
              
              <h3 className="text-xl font-mono font-semibold mb-4 gradient-text">
                {feature.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};