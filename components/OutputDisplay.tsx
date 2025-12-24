
import React, { useState } from 'react';
import { SEOOutput } from '../types';

interface OutputDisplayProps {
  output: SEOOutput | null;
}

const OutputDisplay: React.FC<OutputDisplayProps> = ({ output }) => {
  if (!output) return null;

  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const copyToClipboard = (text: string, sectionId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionId);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const SectionHeader = ({ icon, title, contentToCopy, sectionId }: { icon: string, title: string, contentToCopy: string, sectionId: string }) => (
    <div className="flex items-center justify-between mb-4 mt-8 first:mt-0">
      <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2 devotional-font">
        <i className={`${icon} text-saffron`}></i> {title}
      </h3>
      <button 
        onClick={() => copyToClipboard(contentToCopy, sectionId)}
        className="text-xs flex items-center gap-1 px-3 py-1.5 rounded-full bg-saffron/10 text-saffron font-semibold hover:bg-saffron hover:text-white transition-colors"
      >
        {copiedSection === sectionId ? (
          <><i className="fa-solid fa-check"></i> Copied</>
        ) : (
          <><i className="fa-solid fa-copy"></i> Copy Section</>
        )}
      </button>
    </div>
  );

  return (
    <div className="mt-12 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white rounded-2xl shadow-xl p-8 border-l-4 border-saffron overflow-hidden relative">
        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
          <i className="fa-solid fa-bullseye text-8xl"></i>
        </div>

        {/* Titles */}
        <SectionHeader 
          icon="fa-solid fa-heading" 
          title="SEO Optimized Titles" 
          contentToCopy={output.titles.join('\n')} 
          sectionId="titles"
        />
        <div className="space-y-3">
          {output.titles.map((title, idx) => (
            <div key={idx} className="p-4 bg-orange-50 border border-orange-100 rounded-xl relative group">
              <span className="absolute -left-2 top-1/2 -translate-y-1/2 w-1 h-8 bg-saffron rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
              <p className="text-gray-800 font-medium text-lg leading-snug">{title}</p>
              <div className="text-[10px] text-gray-500 mt-1 uppercase tracking-wider font-bold">Variation {idx + 1} • {title.length} characters</div>
            </div>
          ))}
        </div>

        {/* Short SEO Hook */}
        <SectionHeader 
          icon="fa-solid fa-magnet" 
          title="Short SEO Hook" 
          contentToCopy={output.shortHook} 
          sectionId="hook"
        />
        <div className="p-4 bg-purple-50 border border-purple-100 rounded-xl">
          <p className="text-purple-900 italic font-medium whitespace-pre-wrap leading-relaxed">{output.shortHook}</p>
        </div>

        {/* Description */}
        <SectionHeader 
          icon="fa-solid fa-align-left" 
          title="Viral YouTube Description" 
          contentToCopy={output.description} 
          sectionId="desc"
        />
        <div className="p-6 bg-gray-50 border border-gray-200 rounded-xl max-h-96 overflow-y-auto custom-scrollbar">
          <pre className="text-gray-700 whitespace-pre-wrap text-sm leading-relaxed font-sans">{output.description}</pre>
        </div>

        {/* Meaning Section */}
        {output.meaningSection && (
          <>
            <SectionHeader 
              icon="fa-solid fa-book-open" 
              title="Spiritual Meaning Section" 
              contentToCopy={output.meaningSection} 
              sectionId="meaning"
            />
            <div className="p-6 bg-amber-50 border border-amber-100 rounded-xl">
              <p className="text-amber-900 leading-relaxed italic">{output.meaningSection}</p>
            </div>
          </>
        )}

        {/* Hashtags */}
        <SectionHeader 
          icon="fa-solid fa-hashtag" 
          title="High-Ranking Hashtags" 
          contentToCopy={output.hashtags.join(' ')} 
          sectionId="hashtags"
        />
        <div className="flex flex-wrap gap-2">
          {output.hashtags.map((tag, idx) => (
            <span key={idx} className="px-3 py-1 bg-saffron/5 border border-saffron/20 text-saffron rounded-lg text-sm font-medium">
              {tag}
            </span>
          ))}
        </div>

        {/* YouTube Tags */}
        <SectionHeader 
          icon="fa-solid fa-tags" 
          title="Backend Video Tags" 
          contentToCopy={output.tags.join(', ')} 
          sectionId="tags"
        />
        <div className="p-4 bg-gray-100 rounded-xl text-xs text-gray-500 font-mono break-all leading-relaxed">
          {output.tags.join(', ')}
        </div>

        {/* CTA Options */}
        <SectionHeader 
          icon="fa-solid fa-comment-dots" 
          title="Engagement Call-to-Actions" 
          contentToCopy={output.ctaOptions.join('\n')} 
          sectionId="ctas"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {output.ctaOptions.map((cta, idx) => (
            <div key={idx} className="p-3 bg-blue-50 border border-blue-100 rounded-lg text-blue-900 text-sm font-medium text-center">
              {cta}
            </div>
          ))}
        </div>
      </div>
      
      <div className="bg-saffron text-white p-6 rounded-2xl flex items-center justify-between">
        <div>
          <h4 className="font-bold text-lg">Optimized for 2025 Algorithm</h4>
          <p className="text-sm opacity-90">Metadata reflects current devotional search trends and suggested video triggers.</p>
        </div>
        <i className="fa-solid fa-rocket text-3xl opacity-50"></i>
      </div>
    </div>
  );
};

export default OutputDisplay;
