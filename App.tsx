
import React, { useState } from 'react';
import Header from './components/Header';
import InputForm from './components/InputForm';
import OutputDisplay from './components/OutputDisplay';
import { SEOInputValues, SEOOutput } from './types';
import { generateSEOContent } from './services/geminiService';

const App: React.FC = () => {
  const [inputs, setInputs] = useState<SEOInputValues>({
    deityName: 'Hanuman',
    contentType: 'Hanuman Chalisa',
    videoType: 'Devotional Song / Bhajan',
    artistName: 'RatneshTiwari',
    lyricsAuthor: 'Goswami Tulsidas',
    language: 'Sanskrit / Hindi',
    englishLyricsAvailable: true,
    useCase: 'Morning Prayer, Meditation, Protection',
    isAiGenerated: true,
    videoDuration: '7–11 Minutes',
    targetYear: '2025',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [output, setOutput] = useState<SEOOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await generateSEOContent(inputs);
      setOutput(result);
      // Smooth scroll to results
      setTimeout(() => {
        document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err: any) {
      console.error(err);
      setError('Pranam! Something went wrong while generating the content. Please ensure your API Key is active.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-20">
      <Header />
      
      <main className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-1 gap-8">
          <InputForm 
            inputs={inputs} 
            setInputs={setInputs} 
            onGenerate={handleGenerate} 
            isLoading={isLoading} 
          />

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-6 rounded-2xl flex items-center gap-4">
              <i className="fa-solid fa-circle-exclamation text-2xl"></i>
              <p className="font-medium">{error}</p>
            </div>
          )}

          <div id="results-section">
            <OutputDisplay output={output} />
          </div>
        </div>

        {/* Tool Description Footer */}
        <section className="mt-20 border-t border-gray-200 pt-12 text-center text-gray-500">
          <h3 className="devotional-font text-2xl mb-4 text-gray-700">The Power of Spiritual SEO</h3>
          <p className="max-w-3xl mx-auto leading-relaxed mb-6">
            Our algorithm focuses on "Devotional Intent"—matching morning routines, meditation habits, and spiritual search patterns. 
            By combining high-retention titles with emotional long-form descriptions, we help your content reach the souls that need it most.
          </p>
          <div className="flex justify-center gap-8 opacity-60">
            <div className="flex flex-col items-center">
              <i className="fa-solid fa-chart-line text-2xl mb-2"></i>
              <span className="text-xs uppercase tracking-widest font-bold">Search Ranking</span>
            </div>
            <div className="flex flex-col items-center">
              <i className="fa-solid fa-heart text-2xl mb-2"></i>
              <span className="text-xs uppercase tracking-widest font-bold">Audience Trust</span>
            </div>
            <div className="flex flex-col items-center">
              <i className="fa-solid fa-clock-rotate-left text-2xl mb-2"></i>
              <span className="text-xs uppercase tracking-widest font-bold">Higher Retention</span>
            </div>
          </div>
        </section>
      </main>

      {/* Floating Action Hint */}
      {!output && !isLoading && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-white px-6 py-3 rounded-full shadow-2xl border border-saffron/20 flex items-center gap-3 animate-bounce">
          <span className="text-saffron font-bold">🕉️ Start Your Journey</span>
          <span className="text-gray-400 text-sm">Fill in the deity details above</span>
        </div>
      )}
    </div>
  );
};

export default App;
