import React, { useState, useEffect } from 'react';
import { CVProfile, JobListing, SearchConfig } from '../types';
import { fetchJobsWithAI } from '../services/geminiService';
import JobCard from './JobCard';

interface Props {
  profile: CVProfile;
  onReset: () => void;
}

const JobDashboard: React.FC<Props> = ({ profile, onReset }) => {
  const [jobs, setJobs] = useState<JobListing[]>([]);
  const [loading, setLoading] = useState(false);
  const [config, setConfig] = useState<SearchConfig>({
    frequency: 'daily',
    keywords: ['Remote', 'Morocco', 'Fullstack', 'Frontend'],
    locations: ['Casablanca', 'Rabat', 'Remote'],
    lastRun: null
  });

  const runSearch = async () => {
    setLoading(true);
    try {
      const results = await fetchJobsWithAI(profile, config.keywords, config.locations);
      setJobs(prev => [...results, ...prev]);
      setConfig(prev => ({ ...prev, lastRun: new Date().toLocaleString() }));
    } catch (err) {
      console.error('Search failed:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runSearch();
  }, []);

  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Welcome, {profile.name}</h1>
          <p className="text-gray-500">AI Agent is active and searching for matches...</p>
        </div>
        <div className="flex gap-3">
          <button onClick={runSearch} disabled={loading} className="px-6 py-3 bg-emerald-600 text-white rounded-xl font-bold shadow-lg disabled:bg-emerald-300">
            {loading ? 'Scanning...' : 'Scan Now'}
          </button>
          <button onClick={onReset} className="px-6 py-3 bg-white text-gray-600 border border-gray-200 rounded-xl font-bold">
            Update CV
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-4">Agent Status</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Auto-Scan:</span><span className="text-emerald-600 font-bold">Enabled</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Last Run:</span><span className="text-gray-900">{config.lastRun || 'Never'}</span></div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-3">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Recommended Opportunities ({jobs.length})</h2>
          {loading && jobs.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-gray-500">Searching job boards...</p>
            </div>
          ) : (
            <div className="space-y-6">
              {jobs.map((job, idx) => <JobCard key={job.id || idx} job={job} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobDashboard;