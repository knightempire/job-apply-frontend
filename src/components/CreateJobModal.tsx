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
  // Destructure getValues to use in validation functions
  const { register, handleSubmit, formState: { errors }, reset, getValues } = useForm<JobFormInputs>({
    // Set default values so the disabled option is selected initially
    defaultValues: {
      location: "",
      jobType: "FullTime"
    }
  });

  const processSubmit: SubmitHandler<JobFormInputs> = (data) => {
    onFormSubmit(data);
    reset(); // Reset form after successful submission
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div
      // Added bg-black for a proper backdrop effect
      className="fixed inset-0  bg-opacity-60 flex items-center justify-center z-50 p-4"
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
        {/* The form now calls the simplified processSubmit handler */}
        <form onSubmit={handleSubmit(processSubmit)}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Job Title */}
            <div>
              <label htmlFor="jobTitle" className="block text-base font-semibold text-gray-700 mb-2">Job Title</label>
              <input type="text" id="jobTitle" {...register('jobTitle', { required: 'Job Title is required' })} className="w-full border border-gray-300 rounded-lg p-3 placeholder-gray-400 text-base" placeholder="Full Stack Developer" />
              {errors.jobTitle && <span className="text-red-500 text-sm mt-1 block">{errors.jobTitle.message}</span>}
            </div>
            {/* Company Name */}
            <div>
              <label htmlFor="companyName" className="block text-base font-semibold text-gray-700 mb-2">Company Name</label>
              <input type="text" id="companyName" {...register('companyName', { required: 'Company Name is required' })} className="w-full border border-gray-300 rounded-lg p-3 placeholder-gray-400 text-base" placeholder="Amazon, Microsoft, Swiggy" />
              {errors.companyName && <span className="text-red-500 text-sm mt-1 block">{errors.companyName.message}</span>}
            </div>
            {/* Location */}
            <div className="relative">
              <label htmlFor="location" className="block text-base font-semibold text-gray-700 mb-2">Location</label>
              <select id="location" {...register('location', { required: 'Location is required' })} className="w-full border border-gray-300 rounded-lg p-3 appearance-none placeholder-gray-400 text-base">
                {/* CHANGE 1: Placeholder is now visible by default but disabled and hidden from dropdown */}
                <option value="" disabled hidden>Choose Location</option>
                <option value="Chennai">Chennai</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Remote">Remote</option>
              </select>
              <ChevronDown className="absolute right-3 top-11 text-gray-400" size={20}/>
              {errors.location && <span className="text-red-500 text-sm mt-1 block">{errors.location.message}</span>}
            </div>
            {/* Job Type */}
            <div className="relative">
              <label htmlFor="jobType" className="block text-base font-semibold text-gray-700 mb-2">Job Type</label>
              <select id="jobType" {...register('jobType', { required: 'Job Type is required' })} className="w-full border border-gray-300 rounded-lg p-3 appearance-none placeholder-gray-400 text-base">
                <option value="FullTime">FullTime</option>
                <option value="PartTime">PartTime</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
              </select>
              <ChevronDown className="absolute right-3 top-11 text-gray-400" size={20}/>
              {errors.jobType && <span className="text-red-500 text-sm mt-1 block">{errors.jobType.message}</span>}
            </div>
            {/* Salary Range */}
            <div>
              <label className="block text-base font-semibold text-gray-700 mb-2">Salary Range (LPA)</label>
              <div className="flex gap-4">
                <input type="number" {...register('salaryRangeMin', { required: 'Min salary is required', valueAsNumber: true })} className="w-full border border-gray-300 rounded-lg p-3" placeholder="Min" />
                <input 
                  type="number" 
                  {...register('salaryRangeMax', { 
                    required: 'Max salary is required', 
                    valueAsNumber: true,
                    // CHANGE 2: Min salary must be less than or equal to Max salary
                    validate: (value) => {
                      const minValue = getValues('salaryRangeMin');
                      return value >= minValue || 'Max salary must be greater than or equal to min.';
                    }
                  })} 
                  className="w-full border border-gray-300 rounded-lg p-3" 
                  placeholder="Max" 
                />
              </div>
              {errors.salaryRangeMin && <span className="text-red-500 text-sm mt-1 block">{errors.salaryRangeMin.message}</span>}
              {errors.salaryRangeMax && <span className="text-red-500 text-sm mt-1 block">{errors.salaryRangeMax.message}</span>}
            </div>
            {/* Application Deadline */}
            <div>
              <label htmlFor="applicationDeadline" className="block text-base font-semibold text-gray-700 mb-2">Application Deadline</label>
              <input 
                type="date" 
                id="applicationDeadline" 
                {...register('applicationDeadline', {
                  required: 'Deadline is required',
                  // CHANGE 3: Deadline must be today or a future date
                  validate: (value) => {
                    const today = new Date();
                    const deadline = new Date(value);
                    // Set hours to 0 to compare dates only, not times
                    today.setHours(0, 0, 0, 0);
                    return deadline >= today || 'Deadline cannot be in the past.';
                  }
                })} 
                className="w-full border border-gray-300 rounded-lg p-3 text-base" 
              />
              {errors.applicationDeadline && <span className="text-red-500 text-sm mt-1 block">{errors.applicationDeadline.message}</span>}
            </div>
            {/* Job Description */}
            <div className="md:col-span-2">
              <label htmlFor="jobDescription" className="block text-base font-semibold text-gray-700 mb-2">Job Description</label>
              <textarea id="jobDescription" {...register('jobDescription', { required: 'Job Description is required' })} rows={4} className="w-full border border-gray-300 rounded-lg p-3 placeholder-gray-400 text-base" placeholder="Share a description..."></textarea>
              {errors.jobDescription && <span className="text-red-500 text-sm mt-1 block">{errors.jobDescription.message}</span>}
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