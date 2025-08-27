import { useState, useEffect } from 'react';
import { JobApplication, FilterOptions } from '../types';
import { getApplications, addApplication, updateApplication, deleteApplication } from '../utils/storage';

export const useApplications = () => {
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [filteredApplications, setFilteredApplications] = useState<JobApplication[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadApplications = () => {
      const apps = getApplications();
      setApplications(apps);
      setFilteredApplications(apps);
      setLoading(false);
    };

    loadApplications();
  }, []);

  const createApplication = (appData: Omit<JobApplication, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newApp = addApplication(appData);
    const updatedApps = [...applications, newApp];
    setApplications(updatedApps);
    applyFilters(updatedApps, currentFilters);
    return newApp;
  };

  const editApplication = (id: string, updates: Partial<JobApplication>) => {
    const updatedApp = updateApplication(id, updates);
    if (updatedApp) {
      const updatedApps = applications.map(app => app.id === id ? updatedApp : app);
      setApplications(updatedApps);
      applyFilters(updatedApps, currentFilters);
      return updatedApp;
    }
    return null;
  };

  const removeApplication = (id: string) => {
    const success = deleteApplication(id);
    if (success) {
      const updatedApps = applications.filter(app => app.id !== id);
      setApplications(updatedApps);
      applyFilters(updatedApps, currentFilters);
    }
    return success;
  };

  const [currentFilters, setCurrentFilters] = useState<FilterOptions>({});

  const applyFilters = (apps: JobApplication[], filters: FilterOptions) => {
    let filtered = [...apps];

    if (filters.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(app =>
        app.company.toLowerCase().includes(search) ||
        app.position.toLowerCase().includes(search) ||
        app.location.toLowerCase().includes(search)
      );
    }

    if (filters.status && filters.status !== 'all') {
      filtered = filtered.filter(app => app.status === filters.status);
    }

    if (filters.jobType && filters.jobType !== 'all') {
      filtered = filtered.filter(app => app.jobType === filters.jobType);
    }

    if (filters.source && filters.source !== 'all') {
      filtered = filtered.filter(app => app.source === filters.source);
    }

    if (filters.priority && filters.priority !== 'all') {
      filtered = filtered.filter(app => app.priority === filters.priority);
    }

    setFilteredApplications(filtered);
    setCurrentFilters(filters);
  };

  const filterApplications = (filters: FilterOptions) => {
    applyFilters(applications, filters);
  };

  const getStats = () => {
    const total = applications.length;
    const applied = applications.filter(app => app.status === 'Applied').length;
    const interview = applications.filter(app => app.status === 'Interview').length;
    const offer = applications.filter(app => app.status === 'Offer').length;
    const rejected = applications.filter(app => app.status === 'Rejected').length;

    return { total, applied, interview, offer, rejected };
  };

  return {
    applications: filteredApplications,
    allApplications: applications,
    loading,
    createApplication,
    editApplication,
    removeApplication,
    filterApplications,
    getStats,
  };
};