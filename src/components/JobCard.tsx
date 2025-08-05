// /components/JobCard.tsx

"use client";

import { User, Briefcase } from 'lucide-react';
import type { Job } from '@/types';

interface JobCardProps {
  job: Job;
}

const splitDescription = (desc: string) => desc ? desc.split(/\r?\n/).filter(Boolean) : [];

export function JobCard({ job }: JobCardProps) {
  // Calculate time difference using IST (Asia/Kolkata)
  let timeStr = '';
  if (job.createdTime) {
    // Parse UTC ISO string
    const jobDateUTC = new Date(job.createdTime);
    const nowUTC = new Date();

    // Manual IST calculation
    const IST_OFFSET_MS = (5 * 60 * 60 * 1000) + (30 * 60 * 1000);
    const jobTimeIST = new Date(jobDateUTC.getTime() + IST_OFFSET_MS);
    const nowTimeIST = new Date(nowUTC.getTime() );

    // Print current time of India (Asia/Kolkata)
    const indiaTime = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
    console.log('Current time of India (Asia/Kolkata):', indiaTime);

    // Calculate difference in IST
    const diffMs = nowTimeIST.getTime() - jobTimeIST.getTime();
    const diffMin = Math.floor(diffMs / (1000 * 60));
    const diffHr = Math.floor(diffMin / 60);

    if (diffHr < 1) {
      timeStr = `${diffMin} min ago`;
    } else if (diffHr < 24) {
      timeStr = `${diffHr} hr ago`;
    } else {
      timeStr = `${Math.floor(diffHr / 24)} day ago`;
    }

    // For logging, show IST time
    console.log('Job createdTime in Asia/Kolkata (manual +5:30):', jobTimeIST.toLocaleString(), jobTimeIST);
    console.log('Current time in Asia/Kolkata (manual +5:30):', nowTimeIST.toLocaleString(), nowTimeIST);
  }
  return (
    <div className="bg-white p-6 rounded-lg shadow-md flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-start justify-between">
        <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-gray-100">
          <span className="text-2xl font-bold text-gray-700">{job.logo}</span>
        </div>
        <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-1 rounded-full">{timeStr}</span>
      </div>
      <h3 className="text-lg font-bold mt-4">{job.title}</h3>
      <div className="text-sm text-gray-500 font-semibold mb-1">{job.companyName}</div>
      <div className="flex items-center gap-4 text-gray-500 text-sm mt-2">
        <span className="flex items-center gap-1"><User size={14} /> {job.exp}</span>
        <span className="flex items-center gap-1"><Briefcase size={14} /> {job.type}</span>
        <span className="font-semibold text-gray-700">{job.salary}</span>
      </div>
      <ul className="list-disc list-inside text-gray-600 text-sm mt-4 space-y-1 flex-grow">
        {job.description
          ? splitDescription(job.description).map((point, i) => <li key={i}>{point}</li>)
          : <li>No description provided.</li>
        }
      </ul>
          {/* Hide Apply Now if deadline passed, else show button */}
          {(() => {
            let showApply = true;
            if (job.applicationDeadline) {
              const deadline = new Date(job.applicationDeadline);
              const now = new Date();
              if (now > deadline) {
                showApply = false;
              }
            }
            if (showApply) {
              return (
                <button className="w-full bg-cyan-500 text-white font-semibold py-2.5 rounded-lg mt-6 hover:bg-cyan-600 transition-colors">
                  Apply Now
                </button>
              );
            } else {
              return (
                <div className="w-full bg-gray-300 text-gray-500 font-semibold py-2.5 rounded-lg mt-6 cursor-not-allowed text-center select-none">
                  Applications Closed
                </div>
              );
            }
          })()}
    </div>
  );
}