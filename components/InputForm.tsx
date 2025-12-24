
import React from 'react';
import { SEOInputValues } from '../types';

interface InputFormProps {
  inputs: SEOInputValues;
  setInputs: (inputs: SEOInputValues) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ inputs, setInputs, onGenerate, isLoading }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setInputs({ ...inputs, [name]: val });
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border-t-4 border-saffron">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 devotional-font flex items-center gap-2">
        <i className="fa-solid fa-sliders text-saffron"></i>
        Input Video Parameters
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Deity Name</label>
          <input 
            type="text" name="deityName" value={inputs.deityName} onChange={handleChange}
            placeholder="e.g., Hanuman, Shiva, Krishna"
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-saffron focus:outline-none transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Content Type</label>
          <input 
            type="text" name="contentType" value={inputs.contentType} onChange={handleChange}
            placeholder="e.g., Hanuman Chalisa, Mahamrityunjaya Mantra"
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-saffron focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Video Type</label>
          <select 
            name="videoType" value={inputs.videoType} onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-saffron focus:outline-none"
          >
            <option>Devotional Song / Bhajan</option>
            <option>Mantra Chanting</option>
            <option>Aarti / Chalisa</option>
            <option>Spiritual Discourse</option>
            <option>Meditation Music</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Artist / Singer</label>
          <input 
            type="text" name="artistName" value={inputs.artistName} onChange={handleChange}
            placeholder="Artist Name"
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-saffron focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Lyrics Author</label>
          <input 
            type="text" name="lyricsAuthor" value={inputs.lyricsAuthor} onChange={handleChange}
            placeholder="e.g., Goswami Tulsidas"
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-saffron focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Language</label>
          <input 
            type="text" name="language" value={inputs.language} onChange={handleChange}
            placeholder="e.g., Sanskrit, Hindi, English"
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-saffron focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Duration</label>
          <input 
            type="text" name="videoDuration" value={inputs.videoDuration} onChange={handleChange}
            placeholder="e.g., 7-11 Minutes"
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-saffron focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Target Year</label>
          <input 
            type="text" name="targetYear" value={inputs.targetYear} onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-saffron focus:outline-none"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Use Case</label>
          <input 
            type="text" name="useCase" value={inputs.useCase} onChange={handleChange}
            placeholder="e.g., Morning Prayer, Meditation, Protection"
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-saffron focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-6">
        <label className="flex items-center gap-2 cursor-pointer group">
          <input 
            type="checkbox" name="englishLyricsAvailable" 
            checked={inputs.englishLyricsAvailable} onChange={handleChange}
            className="w-5 h-5 text-saffron border-gray-300 rounded focus:ring-saffron"
          />
          <span className="text-sm text-gray-700 group-hover:text-gray-900 font-medium">Include English Meaning Section</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer group">
          <input 
            type="checkbox" name="isAiGenerated" 
            checked={inputs.isAiGenerated} onChange={handleChange}
            className="w-5 h-5 text-saffron border-gray-300 rounded focus:ring-saffron"
          />
          <span className="text-sm text-gray-700 group-hover:text-gray-900 font-medium">AI Generated Visuals</span>
        </label>
      </div>

      <button
        onClick={onGenerate}
        disabled={isLoading || !inputs.deityName}
        className={`mt-8 w-full py-4 rounded-xl text-white font-bold text-lg shadow-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] ${
          isLoading || !inputs.deityName ? 'bg-gray-400 cursor-not-allowed' : 'gradient-bhakti'
        }`}
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <i className="fa-solid fa-spinner fa-spin"></i> Analyzing Algorithm Patterns...
          </span>
        ) : (
          <span className="flex items-center justify-center gap-2">
            <i className="fa-solid fa-wand-magic-sparkles"></i> Generate Viral SEO Content
          </span>
        )}
      </button>
    </div>
  );
};

export default InputForm;
