// /app/page.tsx

"use client";

import React, { useState } from 'react';
import { SubmitHandler } from 'react-hook-form';
import type { Job, JobFormInputs } from '@/types';

// Import all the new components
import { NavBar } from '@/components/NavBar';
import { FilterBar } from '@/components/FilterBar';
import { JobGrid } from '@/components/JobGrid';
import { CreateJobModal } from '@/components/CreateJobModal';

// Mock data can stay here or be moved to a separate file (e.g., /lib/data.ts)
const jobsData: Job[] = [
    // ... (Your original jobsData array)
      {
    companyName: 'Amazon', logo: 'A', title: 'Full Stack Developer', exp: '1-3 yr Exp', type: 'FullTime', salary: '12LPA', description: 'Develop and maintain web applications. Collaborate with cross-functional teams.', location: 'Chennai', salaryMin: 1000000, salaryMax: 1200000,
  },
  {
    companyName: 'TCS', logo: 'T', title: 'Node Js Developer', exp: '1-3 yr Exp', type: 'PartTime', salary: '10LPA', description: 'Build scalable backend services using Node.js. Work with cloud technologies.', location: 'Bangalore', salaryMin: 800000, salaryMax: 1000000,
  },
  {
    companyName: 'Orange', logo: 'O', title: 'UX/UI Designer', exp: '1-3 yr Exp', type: 'Contract', salary: '8LPA', description: 'Design user interfaces and experiences. Work closely with product managers.', location: 'Mumbai', salaryMin: 700000, salaryMax: 800000,
  },
  {
    companyName: 'Amazon', logo: 'A', title: 'Frontend Developer', exp: '1-3 yr Exp', type: 'Internship', salary: '5LPA', description: 'Assist in frontend development. Learn modern web technologies.', location: 'Remote', salaryMin: 400000, salaryMax: 500000,
  },
  {
    companyName: 'TCS', logo: 'T', title: 'Backend Developer', exp: '1-3 yr Exp', type: 'FullTime', salary: '11LPA', description: 'Develop backend APIs. Optimize database queries.', location: 'Chennai', salaryMin: 900000, salaryMax: 1100000,
  },
  {
    companyName: 'Orange', logo: 'O', title: 'Product Manager', exp: '1-3 yr Exp', type: 'Contract', salary: '15LPA', description: 'Lead product development. Coordinate between teams.', location: 'Bangalore', salaryMin: 1300000, salaryMax: 1500000,
  },
  {
    companyName: 'Amazon', logo: 'A', title: 'QA Engineer', exp: '1-3 yr Exp', type: 'FullTime', salary: '9LPA', description: 'Test software products. Ensure quality standards.', location: 'Mumbai', salaryMin: 800000, salaryMax: 900000,
  },
  {
    companyName: 'TCS', logo: 'T', title: 'DevOps Engineer', exp: '1-3 yr Exp', type: 'PartTime', salary: '7LPA', description: 'Manage CI/CD pipelines. Automate infrastructure.', location: 'Remote', salaryMin: 600000, salaryMax: 700000,
  },
];

export default function JobManagementPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [jobs, setJobs] = useState<Job[]>(jobsData);

  // State for filters
  const [searchTitle, setSearchTitle] = useState("");
  const [filterLocation, setFilterLocation] = useState("");
  const [filterType, setFilterType] = useState("");
  const [salaryRange, setSalaryRange] = useState([400000, 1500000]);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const onFormSubmit: SubmitHandler<JobFormInputs> = (data) => {
    // Note: React Hook Form returns string for number inputs, so we parse them.
    const minSalary = data.salaryRangeMin * 100000;
    const maxSalary = data.salaryRangeMax * 100000;
    
    const newJob: Job = {
      companyName: data.companyName,
      logo: data.companyName ? data.companyName[0].toUpperCase() : '?',
      title: data.jobTitle,
      exp: '0-1 yr Exp', // Default for new jobs
      type: data.jobType,
      salary: `${data.salaryRangeMin} - ${data.salaryRangeMax} LPA`,
      description: data.jobDescription,
      location: data.location,
      salaryMin: minSalary,
      salaryMax: maxSalary,
    };
    
    setJobs([newJob, ...jobs]);
    handleCloseModal();
  };

  // Filtering logic
  const filteredJobs = jobs.filter((job) => {
    const matchesTitle = searchTitle === "" || job.title.toLowerCase().includes(searchTitle.toLowerCase());
    const matchesLocation = filterLocation === "" || job.location === filterLocation;
    const matchesType = filterType === "" || job.type === filterType;
    const matchesSalary = job.salaryMin >= salaryRange[0] && job.salaryMax <= salaryRange[1];
    return matchesTitle && matchesLocation && matchesType && matchesSalary;
  });

  return (
    <div className="min-h-screen">
      <div className={`container mx-auto p-4 sm:p-6 lg:p-8 ${isModalOpen ? 'blur-sm' : ''}`}>
        <NavBar onOpenModal={handleOpenModal} />

        <main className="mt-8">
          <FilterBar
            searchTitle={searchTitle}
            setSearchTitle={setSearchTitle}
            filterLocation={filterLocation}
            setFilterLocation={setFilterLocation}
            filterType={filterType}
            setFilterType={setFilterType}
            salaryRange={salaryRange}
            setSalaryRange={setSalaryRange}
          />
          <JobGrid jobs={filteredJobs} />
        </main>
      </div>

      <CreateJobModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onFormSubmit={onFormSubmit}
      />
    </div>
  );
}