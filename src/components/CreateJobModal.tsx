// /components/CreateJobModal.tsx

"use client";

import { useForm, SubmitHandler } from 'react-hook-form';
import { ChevronDown, X } from 'lucide-react';
import type { JobFormInputs } from '@/types';

interface CreateJobModalProps {
  isOpen: boolean;
  onClose: () => void;
  onFormSubmit: SubmitHandler<JobFormInputs>;
}

export function CreateJobModal({ isOpen, onClose, onFormSubmit }: CreateJobModalProps) {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<JobFormInputs>();

  const processSubmit: SubmitHandler<JobFormInputs> = (data) => {
    onFormSubmit(data);
    reset(); // Reset form after successful submission
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Create Job Opening</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>
        <form onSubmit={handleSubmit(processSubmit)}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Job Title */}
            <div>
              <label htmlFor="jobTitle" className="block text-base font-semibold text-gray-700 mb-2">Job Title</label>
              <input type="text" id="jobTitle" {...register('jobTitle', { required: true })} className="w-full border border-gray-300 rounded-lg p-3 placeholder-gray-400 text-base" placeholder="Full Stack Developer" />
              {errors.jobTitle && <span className="text-red-500 text-sm mt-1 block">Job Title is required</span>}
            </div>
            {/* Company Name */}
            <div>
              <label htmlFor="companyName" className="block text-base font-semibold text-gray-700 mb-2">Company Name</label>
              <input type="text" id="companyName" {...register('companyName', { required: true })} className="w-full border border-gray-300 rounded-lg p-3 placeholder-gray-400 text-base" placeholder="Amazon, Microsoft, Swiggy" />
              {errors.companyName && <span className="text-red-500 text-sm mt-1 block">Company Name is required</span>}
            </div>
            {/* Location */}
            <div className="relative">
              <label htmlFor="location" className="block text-base font-semibold text-gray-700 mb-2">Location</label>
              <select id="location" {...register('location', { required: true })} className="w-full border border-gray-300 rounded-lg p-3 appearance-none placeholder-gray-400 text-base">
                <option value="">Choose Preferred Location</option>
                <option value="Chennai">Chennai</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Remote">Remote</option>
              </select>
              <ChevronDown className="absolute right-3 top-11 text-gray-400" size={20}/>
              {errors.location && <span className="text-red-500 text-sm mt-1 block">Location is required</span>}
            </div>
            {/* Job Type */}
            <div className="relative">
              <label htmlFor="jobType" className="block text-base font-semibold text-gray-700 mb-2">Job Type</label>
              <select id="jobType" {...register('jobType', { required: true })} className="w-full border border-gray-300 rounded-lg p-3 appearance-none placeholder-gray-400 text-base">
                <option value="FullTime">FullTime</option>
                <option value="PartTime">PartTime</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
              </select>
              <ChevronDown className="absolute right-3 top-11 text-gray-400" size={20}/>
              {errors.jobType && <span className="text-red-500 text-sm mt-1 block">Job Type is required</span>}
            </div>
            {/* Salary Range */}
            <div>
              <label className="block text-base font-semibold text-gray-700 mb-2">Salary Range</label>
              <div className="flex gap-4">
                <input type="number" {...register('salaryRangeMin', { required: true, valueAsNumber: true })} className="w-full border border-gray-300 rounded-lg p-3" placeholder="Min Salary (LPA)" />
                <input type="number" {...register('salaryRangeMax', { required: true, valueAsNumber: true })} className="w-full border border-gray-300 rounded-lg p-3" placeholder="Max Salary (LPA)" />
              </div>
              {errors.salaryRangeMin && <span className="text-red-500 text-sm mt-1 block">Min salary is required.</span>}
              {errors.salaryRangeMax && <span className="text-red-500 text-sm mt-1 block">Max salary is required.</span>}
            </div>
            {/* Application Deadline */}
            <div>
              <label htmlFor="applicationDeadline" className="block text-base font-semibold text-gray-700 mb-2">Application Deadline</label>
              <input type="date" id="applicationDeadline" {...register('applicationDeadline')} className="w-full border border-gray-300 rounded-lg p-3 text-base" />
            </div>
            {/* Job Description */}
            <div className="md:col-span-2">
              <label htmlFor="jobDescription" className="block text-base font-semibold text-gray-700 mb-2">Job Description</label>
              <textarea id="jobDescription" {...register('jobDescription', { required: true })} rows={4} className="w-full border border-gray-300 rounded-lg p-3 placeholder-gray-400 text-base" placeholder="Share a description..."></textarea>
              {errors.jobDescription && <span className="text-red-500 text-sm mt-1 block">Job Description is required</span>}
            </div>
          </div>
          {/* Form Buttons */}
          <div className="flex justify-between items-center mt-8">
            <button type="button" className="py-3 px-8 border border-gray-300 rounded-lg text-gray-700 font-semibold bg-white hover:bg-gray-50 flex items-center gap-2">
              Save Draft <ChevronDown size={18} />
            </button>
            <button type="submit" className="py-3 px-10 bg-cyan-500 text-white font-bold rounded-lg hover:bg-cyan-600 transition-colors flex items-center gap-2">
              Publish <span className="text-xl">»</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}