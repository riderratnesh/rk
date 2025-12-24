
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="gradient-bhakti text-white py-12 px-4 shadow-lg mb-8">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex justify-center mb-4">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/30">
            <i className="fa-solid fa-om text-4xl"></i>
          </div>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold devotional-font mb-2">Bhakti SEO Optimizer</h1>
        <p className="text-lg opacity-90 max-w-2xl mx-auto">
          Elevate your Sanatan Dharma content with AI-powered, algorithm-friendly metadata optimized for search and devotional engagement.
        </p>
      </div>
    </header>
  );
};

export default Header;
