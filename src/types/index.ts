// /types/index.ts

export type JobFormInputs = {
  jobTitle: string;
  companyName: string;
  location: string;
  jobType: 'FullTime' | 'PartTime' | 'Contract' | 'Internship';
  salaryRangeMin: number;
  salaryRangeMax: number;
  jobDescription: string;
  requirements: string;
  responsibilities: string;
  applicationDeadline: string;
}

export type Job = {
  companyName: string;
  logo: string;
  title: string;
  exp: string;
  type: 'FullTime' | 'PartTime' | 'Contract' | 'Internship' | string; // Allow string for new types
  salary: string;
  description: string;
  location: string;
  salaryMin: number;
  salaryMax: number;
  createdTime?: string;
  timezone?: string;
  applicationDeadline?: string;
}