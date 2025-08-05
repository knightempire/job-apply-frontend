// /components/FilterBar.tsx

"use client";

import { Search, MapPin, Briefcase } from 'lucide-react';
import { SalaryRangeSlider } from './ui/SalaryRangeSlider';

interface FilterBarProps {
  searchTitle: string;
  setSearchTitle: (value: string) => void;
  filterLocation: string;
  setFilterLocation: (value: string) => void;
  filterType: string;
  setFilterType: (value: string) => void;
  salaryRange: number[];
  setSalaryRange: (value: number[]) => void;
  salaryLabelMin: string;
  salaryLabelMax: string;
  salaryUnit: string;
}

export function FilterBar({
  searchTitle,
  setSearchTitle,
  filterLocation,
  setFilterLocation,
  filterType,
  setFilterType,
  salaryRange,
  setSalaryRange,
  salaryLabelMin,
  salaryLabelMax,
  salaryUnit,
}: FilterBarProps) {
  return (
    <div className="bg-white rounded-lg px-6 py-4 flex items-center justify-between shadow-md" style={{ minHeight: 70 }}>
      {/* Search */}
      <div className="flex items-center gap-2">
        <Search className="text-gray-400" />
        <input
          type="text"
          placeholder="Search By Job Title, Role"
          className="w-48 focus:outline-none bg-transparent"
          value={searchTitle}
          onChange={e => setSearchTitle(e.target.value)}
        />
      </div>
      <div className="h-8 w-px bg-gray-200 mx-6" />
      {/* Location */}
      <div className="flex items-center gap-2">
        <MapPin className="text-gray-400" />
        <select
          className="bg-transparent focus:outline-none appearance-none w-40"
          value={filterLocation}
          onChange={e => setFilterLocation(e.target.value)}
        >
          <option value="">All Locations</option>
          <option value="Chennai">Chennai</option>
          <option value="Bangalore">Bangalore</option>
          <option value="Mumbai">Mumbai</option>
          <option value="Remote">Remote</option>
        </select>
      </div>
      <div className="h-8 w-px bg-gray-200 mx-6" />
      {/* Job Type */}
      <div className="flex items-center gap-2">
        <Briefcase className="text-gray-400" />
        <select
          className="bg-transparent focus:outline-none appearance-none w-32"
          value={filterType}
          onChange={e => setFilterType(e.target.value)}
        >
          <option value="">All Job Types</option>
          <option value="FullTime">FullTime</option>
          <option value="PartTime">PartTime</option>
          <option value="Contract">Contract</option>
          <option value="Internship">Internship</option>
        </select>
      </div>
      <div className="h-8 w-px bg-gray-200 mx-6" />
      {/* Salary Range */}
      <div className="flex items-center gap-2 min-w-[220px] justify-end">
        <span className="text-gray-500 text-sm whitespace-nowrap">{salaryLabelMin} - {salaryLabelMax} ({salaryUnit})</span>
        <SalaryRangeSlider
          value={salaryRange}
          onChange={setSalaryRange}
          min={1}
          max={30}
        />
      </div>
    </div>
  );
}