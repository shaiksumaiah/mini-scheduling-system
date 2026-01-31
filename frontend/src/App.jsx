import React, { useState, useEffect } from 'react';
import { fetchEmployees, fetchJobs, fetchSchedule, assignEmployee, deleteAssignment } from './api';
import EmployeeFilter from './components/EmployeeFilter';
import AssignmentForm from './components/AssignmentForm';
import ScheduleTable from './components/ScheduleTable';
import { AlertCircle, Calendar, Users, Briefcase } from 'lucide-react';

function App() {
  // Central state management
  const [employees, setEmployees] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    role: 'All',
    availableOnly: false
  });

  // Fetch initial data on mount
  useEffect(() => {
    loadData();
  }, []);

  /**
   * Loads all core data resources from the Flask API.
   */
  const loadData = async () => {
    try {
      setLoading(true);
      const [empData, jobData, scheduleData] = await Promise.all([
        fetchEmployees(),
        fetchJobs(),
        fetchSchedule()
      ]);
      setEmployees(empData);
      setJobs(jobData);
      setSchedule(scheduleData);
      setError(null);
    } catch (err) {
      setError("Failed to connect to the backend server. Please ensure Flask is running.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handles the assignment operation.
   * Sends request to backend and refreshes state on success.
   */
  const handleAssign = async (employeeId, jobId) => {
    try {
      setLoading(true);
      await assignEmployee(employeeId, jobId);
      await loadData(); // Reload all data to reflect changes
      setError(null);
    } catch (err) {
      setError(err.message); // Handles descriptive error messages from backend (e.g., "Overlapping time")
    } finally {
      setLoading(false);
    }
  };

  /**
   * Removes an assignment.
   */
  const handleDelete = async (id) => {
    try {
      setLoading(true);
      await deleteAssignment(id);
      await loadData();
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Compute filtered employee list based on UI filters
  const filteredEmployees = employees.filter(emp => {
    const matchesSearch = emp.name.toLowerCase().includes(filters.search.toLowerCase());
    const matchesRole = filters.role === 'All' || emp.role === filters.role;
    const matchesAvailability = !filters.availableOnly || emp.availability;
    return matchesSearch && matchesRole && matchesAvailability;
  });

  // Extract unique roles for the filter dropdown
  const roles = [...new Set(employees.map(emp => emp.role))];

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <Calendar className="header-icon" />
          <h1>Mini Scheduling System</h1>
        </div>
      </header>

      <main className="app-main">
        {error && (
          <div className="alert error">
            <AlertCircle size={20} />
            <span>{error}</span>
            <button className="close-alert" onClick={() => setError(null)}>&times;</button>
          </div>
        )}

        <div className="grid-layout">
          <section className="config-section">
            <div className="card">
              <div className="card-header">
                <Users size={20} />
                <h2>Employee Selection</h2>
              </div>
              <EmployeeFilter
                filters={filters}
                setFilters={setFilters}
                roles={roles}
              />
            </div>

            <div className="card">
              <div className="card-header">
                <Briefcase size={20} />
                <h2>Create Assignment</h2>
              </div>
              <AssignmentForm
                employees={filteredEmployees}
                jobs={jobs}
                onAssign={handleAssign}
                loading={loading}
              />
            </div>
          </section>

          <section className="schedule-section">
            <div className="card full-height">
              <div className="card-header">
                <Calendar size={20} />
                <h2>Assigned Schedule</h2>
              </div>
              <ScheduleTable
                schedule={schedule}
                onDelete={handleDelete}
              />
            </div>
          </section>
        </div>
      </main>

      <footer className="app-footer">
        <p>&copy; 2026 Mini Scheduling System - Technical Assessment</p>
      </footer>
    </div>
  );
}

export default App;
