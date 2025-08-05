// /app/page.tsx

"use client";

import React, { useState, useEffect } from 'react';
import { SubmitHandler } from 'react-hook-form';
import type { Job, JobFormInputs } from '@/types';

import { NavBar } from '@/components/NavBar';
import { FilterBar } from '@/components/FilterBar';
import { JobGrid } from '@/components/JobGrid';
import { CreateJobModal } from '@/components/CreateJobModal';



export default function JobManagementPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [jobs, setJobs] = useState<Job[]>([]);


  const [searchTitle, setSearchTitle] = useState("");
  const [filterLocation, setFilterLocation] = useState("");
  const [filterType, setFilterType] = useState("");

  const [salaryRangeLPA, setSalaryRangeLPA] = useState([1, 30]);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);


  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/get`)
      .then(res => res.json())
      .then(res => {
        console.log('GET /get response:', res);
        if (res.success && Array.isArray(res.data)) {
          // Map backend fields to frontend Job type
          const mappedJobs = res.data.map((job: {
            company_name: string;
            job_title: string;
            job_type: string;
            location: string;
            salary_range_min: number;
            salary_range_max: number;
            job_description: string;
            created_time?: string;
            timezone?: string;
            application_deadline?: string;
          }) => ({
            companyName: job.company_name,
            title: job.job_title,
            type: job.job_type,
            location: job.location,
            salaryMin: Number(job.salary_range_min) / 100000, 
            salaryMax: Number(job.salary_range_max) / 100000, 
            description: job.job_description,
            exp: '',
            salary: `${Math.round(Number(job.salary_range_min)/100000)}-${Math.round(Number(job.salary_range_max)/100000)} LPA`,
            logo: job.company_name ? job.company_name[0].toUpperCase() : '?',
            createdTime: job.created_time,
            timezone: job.timezone || 'Asia/Kolkata',
          }));
          setJobs(mappedJobs);
        }
      });
  }, []);

  // Submit new job to backend
  const onFormSubmit: SubmitHandler<JobFormInputs> = async (data) => {
    const jobPayload = {
      job_title: data.jobTitle,
      company_name: data.companyName,
      location: data.location,
      job_type: data.jobType,
      salary_range_min: data.salaryRangeMin * 100000,
      salary_range_max: data.salaryRangeMax * 100000,
      application_deadline: data.applicationDeadline || null,
      job_description: data.jobDescription,
      created_time: new Date().toISOString(),
      timezone: 'Asia/Kolkata',
    };

    const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/add`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(jobPayload),
    });
    const result = await res.json();
    console.log('POST /add response:', result);
    if (result.success) {
      // After successful add, re-fetch jobs from backend
      fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/get`)
        .then(res => res.json())
        .then(res => {
          console.log('GET /get response (after add):', res);
          if (res.success && Array.isArray(res.data)) {
            const mappedJobs = res.data.map((job: {
              company_name: string;
              job_title: string;
              job_type: string;
              location: string;
              salary_range_min: number;
              salary_range_max: number;
              job_description: string;
              created_time?: string;
              timezone?: string;
              application_deadline?: string;
            }) => ({
              companyName: job.company_name,
              title: job.job_title,
              type: job.job_type,
              location: job.location,
              salaryMin: Number(job.salary_range_min) / 100000, // in lakhs
              salaryMax: Number(job.salary_range_max) / 100000, // in lakhs
              description: job.job_description,
              exp: '',
              salary: `${Math.round(Number(job.salary_range_min)/100000)}-${Math.round(Number(job.salary_range_max)/100000)} LPA`,
              logo: job.company_name ? job.company_name[0].toUpperCase() : '?',
              createdTime: job.created_time,
              timezone: job.timezone || 'Asia/Kolkata',
            }));
            setJobs(mappedJobs);
          }
        });
      handleCloseModal();
    } else {
      handleCloseModal();
    }
  };

  // Filtering logic
  const filteredJobs = jobs.filter((job) => {
    const matchesTitle = searchTitle === "" || (job.title && job.title.toLowerCase().includes(searchTitle.toLowerCase()));
    const matchesLocation = filterLocation === "" || (job.location && job.location === filterLocation);
    const matchesType = filterType === "" || (job.type && job.type === filterType);
    // Salary filter in LPA (lakhs)
    let matchesSalary = true;
    // Only filter if user changes from default 1-30
    if (salaryRangeLPA[0] !== 1 || salaryRangeLPA[1] !== 30) {
      matchesSalary = (typeof job.salaryMin === 'number' && typeof job.salaryMax === 'number')
        ? (
            (job.salaryMin >= salaryRangeLPA[0] && job.salaryMin <= salaryRangeLPA[1]) ||
            (job.salaryMax >= salaryRangeLPA[0] && job.salaryMax <= salaryRangeLPA[1])
          )
        : true;
    }
    return matchesTitle && matchesLocation && matchesType && matchesSalary;
  });
  console.log('filteredJobs:', filteredJobs);
  console.log('Current filters:', {
    searchTitle,
    filterLocation,
    filterType,
    salaryRangeLPA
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
            salaryRange={salaryRangeLPA}
            setSalaryRange={setSalaryRangeLPA}
            salaryLabelMin="Min Salary "
            salaryLabelMax="Max Salary "
            salaryUnit="LPA"
          />
          {filteredJobs.length === 0 ? (
            <div className="text-center text-gray-500 mt-12 text-lg">No jobs available</div>
          ) : (
            <>
              <JobGrid jobs={filteredJobs} />
            </>
          )}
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