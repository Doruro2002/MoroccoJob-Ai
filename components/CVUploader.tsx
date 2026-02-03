import React, { useState } from 'react';
import { parseCVWithAI } from '../services/geminiService';
import { CVProfile } from '../types';

interface Props {
  onParsed: (profile: CVProfile) => void;
}

const CVUploader: React.FC<Props> = ({ onParsed }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pastedText, setPastedText] = useState('');

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setError(null);
    try {
      const text = await file.text();
      const profile = await parseCVWithAI(text);
      onParsed(profile);
    } catch (err) {
      setError('Failed to parse file. Please try pasting the text instead.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePasteSubmit = async () => {
    if (!pastedText.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const profile = await parseCVWithAI(pastedText);
      onParsed(profile);
    } catch (err) {
      setError('AI parsing failed. Please check your connection and try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-8 bg-white rounded-2xl shadow-xl border border-gray-100">
      <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Analyze Your CV</h2>
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Upload File (PDF/DOCX/TXT)</label>
          <input 
            type="file" 
            accept=".pdf,.doc,.docx,.txt"
            onChange={handleFileUpload}
            disabled={loading}
            className="w-full text-sm text-gray-500 file:mr-4 file:py-3 file:px-6 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100 cursor-pointer disabled:opacity-50"
          />
        </div>
        <div className="relative">
          <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-white px-2 text-gray-500">OR PASTE CONTENT</span>
          </div>
        </div>
        <div>
          <textarea
            value={pastedText}
            onChange={(e) => setPastedText(e.target.value)}
            placeholder="Paste your resume text here..."
            className="w-full h-48 p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none transition-all"
            disabled={loading}
          />
        </div>
        {error && <p className="text-red-500 text-sm font-medium">{error}</p>}
        <button
          onClick={handlePasteSubmit}
          disabled={loading || !pastedText.trim()}
          className="w-full py-4 bg-emerald-600 text-white rounded-xl font-bold text-lg hover:bg-emerald-700 transition-colors shadow-lg disabled:bg-gray-400"
        >
          {loading ? 'AI Agent Parsing...' : 'Start Match Engine'}
        </button>
      </div>
    </div>
  );
};

export default CVUploader;