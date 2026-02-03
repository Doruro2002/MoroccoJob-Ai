import React from 'react';
import { JobListing } from '../types';
import { STAR_ICON } from '../constants';

interface Props {
  job: JobListing;
}

const JobCard: React.FC<Props> = ({ job }) => {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <span key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-200'}>
        {STAR_ICON}
      </span>
    ));
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-emerald-700 transition-colors">
            {job.title}
          </h3>
          <p className="text-gray-600 font-medium">{job.company}</p>
          <div className="flex items-center gap-2 mt-1 text-sm text-gray-400">
            <span>{job.location}</span>
            <span>•</span>
            <span>{job.datePosted}</span>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <div className="flex mb-1">
            {renderStars(Math.round(job.relevanceScore))}
          </div>
          <span className="text-xs font-bold text-gray-500">AI MATCH SCORE</span>
        </div>
      </div>
      <div className="mb-4">
        <p className="text-gray-700 text-sm line-clamp-3 mb-3">{job.matchReason}</p>
      </div>
      <a 
        href={job.url} 
        target="_blank" 
        rel="noopener noreferrer"
        className="inline-flex items-center text-emerald-600 font-bold hover:underline"
      >
        View Full Posting
      </a>
    </div>
  );
};

export default JobCard;