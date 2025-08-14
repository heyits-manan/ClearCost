import React from 'react';

export const Navbar = () => {
  const scrollToFeatures = () => {
    const featuresSection = document.getElementById('features');
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 navbar-backdrop">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-xl font-mono font-bold gradient-text">
            ClearCost
          </div>
          <button
            onClick={scrollToFeatures}
            className="text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium"
          >
            Features
          </button>
        </div>
      </div>
    </nav>
  );
};