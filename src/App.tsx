import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Login } from './components/Login';
import { Signup } from './components/Signup';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { ApplicationList } from './components/ApplicationList';
import { ApplicationForm } from './components/ApplicationForm';
import { useApplications } from './hooks/useApplications';
import { JobApplication } from './types';

const MainApp: React.FC = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [editingApplication, setEditingApplication] = useState<JobApplication | null>(null);
  const [showForm, setShowForm] = useState(false);

  const {
    applications,
    allApplications,
    loading,
    createApplication,
    editApplication,
    removeApplication,
    filterApplications,
    getStats,
  } = useApplications();

  const handleViewChange = (view: string) => {
    setCurrentView(view);
    if (view === 'add') {
      setShowForm(true);
      setEditingApplication(null);
    }
  };

  const handleSaveApplication = (data: Omit<JobApplication, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (editingApplication) {
      editApplication(editingApplication.id, data);
    } else {
      createApplication(data);
    }
    setShowForm(false);
    setEditingApplication(null);
    setCurrentView('applications');
  };

  const handleEditApplication = (application: JobApplication) => {
    setEditingApplication(application);
    setShowForm(true);
  };

  const handleDeleteApplication = (id: string) => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      removeApplication(id);
    }
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingApplication(null);
    if (currentView === 'add') {
      setCurrentView('dashboard');
    }
  };

  const stats = getStats();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your applications...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar currentView={currentView} onViewChange={handleViewChange} />
      
      <main className="max-w-7xl mx-auto">
        {currentView === 'dashboard' && (
          <Dashboard applications={allApplications} stats={stats} />
        )}
        
        {currentView === 'applications' && (
          <ApplicationList
            applications={applications}
            onEdit={handleEditApplication}
            onDelete={handleDeleteApplication}
            onFilter={filterApplications}
          />
        )}
      </main>

      {showForm && (
        <ApplicationForm
          application={editingApplication}
          onSave={handleSaveApplication}
          onCancel={handleCancelForm}
        />
      )}
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/" element={
            <ProtectedRoute>
              <MainApp />
            </ProtectedRoute>
          } />
          <Route
            path="*"
            element={
              <Navigate to="/" replace />
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
export default App;