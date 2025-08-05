// /components/NavBar.tsx

"use client";

import { Briefcase } from 'lucide-react';

interface NavBarProps {
  onOpenModal: () => void;
}

export function NavBar({ onOpenModal }: NavBarProps) {
  return (
    <nav className="flex items-center justify-between bg-white rounded-full shadow-lg px-8 py-3 mb-12 mx-auto max-w-4xl">
      <div className="flex items-center gap-8">
        <div className="p-2 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-lg">
          <Briefcase className="text-white" size={24} />
        </div>
        <a href="#" className="text-gray-700 font-medium hover:text-purple-600">Home</a>
        <a href="#" className="text-gray-900 font-bold hover:text-purple-600">Find Jobs</a>
        <a href="#" className="text-gray-700 font-medium hover:text-purple-600">Find Talents</a>
        <a href="#" className="text-gray-700 font-medium hover:text-purple-600">About us</a>
        <a href="#" className="text-gray-700 font-medium hover:text-purple-600">Testimonials</a>
      </div>
      <button
        onClick={onOpenModal}
        className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-semibold py-2 px-6 rounded-full shadow-md hover:opacity-90 transition-opacity"
      >
        Create Jobs
      </button>
    </nav>
  );
}