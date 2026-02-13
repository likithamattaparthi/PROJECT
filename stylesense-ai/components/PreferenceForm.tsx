
import React, { useState } from 'react';
import { UserPreferences } from '../types';

interface PreferenceFormProps {
  onSave: (prefs: UserPreferences) => void;
}

const PreferenceForm: React.FC<PreferenceFormProps> = ({ onSave }) => {
  const [prefs, setPrefs] = useState<UserPreferences>({
    styleType: 'Minimalist',
    bodyType: 'Average',
    gender: 'Neutral',
    colorPalette: ['Monochrome', 'Earth Tones'],
    vibe: 'Sophisticated'
  });

  const styles = ['Minimalist', 'Streetwear', 'Avant-Garde', 'Bohemian', 'Preppy', 'Vintage', 'Gorpcore'];
  const vibes = ['Sophisticated', 'Casual', 'Bold', 'Relaxed', 'Professional', 'Edgy'];

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
      <h2 className="text-3xl mb-6">Your Style Profile</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Primary Style</label>
          <select 
            className="w-full p-3 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black"
            value={prefs.styleType}
            onChange={(e) => setPrefs({...prefs, styleType: e.target.value})}
          >
            {styles.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">The Vibe</label>
          <select 
            className="w-full p-3 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black"
            value={prefs.vibe}
            onChange={(e) => setPrefs({...prefs, vibe: e.target.value})}
          >
            {vibes.map(v => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Style Keywords (Comma separated)</label>
          <input 
            type="text"
            className="w-full p-3 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black"
            placeholder="e.g. Linen, Monochrome, Oversized"
            onChange={(e) => setPrefs({...prefs, colorPalette: e.target.value.split(',').map(s => s.trim())})}
          />
        </div>
      </div>
      <button 
        onClick={() => onSave(prefs)}
        className="mt-8 w-full bg-black text-white py-4 rounded-lg font-bold uppercase tracking-widest hover:bg-gray-800 transition-all shadow-lg active:scale-95"
      >
        Refresh Recommendations
      </button>
    </div>
  );
};

export default PreferenceForm;
