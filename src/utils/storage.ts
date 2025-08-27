import { JobApplication } from '../types';

const STORAGE_KEY = 'job-applications';

export const getApplications = (): JobApplication[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return [];
  }
};

export const saveApplications = (applications: JobApplication[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

export const addApplication = (application: Omit<JobApplication, 'id' | 'createdAt' | 'updatedAt'>): JobApplication => {
  const applications = getApplications();
  const newApplication: JobApplication = {
    ...application,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  
  applications.push(newApplication);
  saveApplications(applications);
  return newApplication;
};

export const updateApplication = (id: string, updates: Partial<JobApplication>): JobApplication | null => {
  const applications = getApplications();
  const index = applications.findIndex(app => app.id === id);
  
  if (index === -1) return null;
  
  applications[index] = {
    ...applications[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  
  saveApplications(applications);
  return applications[index];
};

export const deleteApplication = (id: string): boolean => {
  const applications = getApplications();
  const filteredApplications = applications.filter(app => app.id !== id);
  
  if (filteredApplications.length === applications.length) return false;
  
  saveApplications(filteredApplications);
  return true;
};