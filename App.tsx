import React, { useState, useEffect } from 'react';
import { CVProfile, ViewState } from './types';
import CVUploader from './components/CVUploader';
import JobDashboard from './components/JobDashboard';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('landing');
  const [profile, setProfile] = useState<CVProfile | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('cv_profile');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setProfile(parsed);
        setView('dashboard');
      } catch (e) {
        localStorage.removeItem('cv_profile');
      }
    }
  }, []);

  const handleParsed = (newProfile: CVProfile) => {
    setProfile(newProfile);
    localStorage.setItem('cv_profile', JSON.stringify(newProfile));
    setView('dashboard');
  };

  const handleReset = () => {
    localStorage.removeItem('cv_profile');
    setProfile(null);
    setView('landing');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView(profile ? 'dashboard' : 'landing')}>
            <div className="bg-emerald-600 p-2 rounded-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900">MoroccoJob <span className="text-emerald-600">AI</span></span>
          </div>
          <nav className="flex gap-6">
            <button className="text-gray-500 hover:text-emerald-600 font-medium transition">Market Trends</button>
            <button className="text-gray-500 hover:text-emerald-600 font-medium transition">Help</button>
          </nav>
        </div>
      </header>

      <main className="flex-grow">
        {view === 'landing' && (
          <div className="py-20 px-4">
            <div className="max-w-4xl mx-auto text-center mb-16">
              <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6 leading-tight">
                Your Personal <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">Job Hunting Agent</span>
              </h1>
              <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
                Stop scrolling through thousands of posts. Our AI agent scans Moroccan and international boards, matches your CV, and alerts you to the 5-star opportunities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => setView('onboarding')}
                  className="px-8 py-4 bg-emerald-600 text-white rounded-2xl font-bold text-lg hover:bg-emerald-700 transition shadow-xl hover:shadow-emerald-200"
                >
                  Setup Agent Free
                </button>
                <button className="px-8 py-4 bg-white text-gray-700 border border-gray-200 rounded-2xl font-bold text-lg hover:bg-gray-50 transition">
                  How it Works
                </button>
              </div>
            </div>
          </div>
        )}

        {view === 'onboarding' && (
          <div className="py-12 bg-emerald-50/30 min-h-screen">
            <CVUploader onParsed={handleParsed} />
          </div>
        )}

        {view === 'dashboard' && profile && (
          <JobDashboard profile={profile} onReset={handleReset} />
        )}
      </main>

      <footer className="bg-gray-900 text-white py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <span className="text-2xl font-bold">MoroccoJob AI</span>
              <p className="text-gray-400 mt-2 text-sm max-w-xs">Building the future of recruitment in Morocco using Generative AI.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;