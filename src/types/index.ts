export interface JobApplication {
  id: string;
  company: string;
  position: string;
  location: string;
  salary?: string;
  jobType: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  status: 'Applied' | 'Interview' | 'Offer' | 'Rejected';
  applicationDate: string;
  source: 'LinkedIn' | 'Indeed' | 'Company Website' | 'Referral' | 'Other';
  description?: string;
  notes?: string;
  contactPerson?: string;
  contactEmail?: string;
  nextStepDate?: string;
  priority: 'Low' | 'Medium' | 'High';
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface FilterOptions {
  status?: string;
  jobType?: string;
  source?: string;
  priority?: string;
  dateRange?: {
    start: string;
    end: string;
  };
  search?: string;
}