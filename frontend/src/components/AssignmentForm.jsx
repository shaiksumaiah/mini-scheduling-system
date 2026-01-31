import React from 'react';

const AssignmentForm = ({ employees, jobs, onAssign, loading }) => {
    const [selectedEmployee, setSelectedEmployee] = React.useState('');
    const [selectedJob, setSelectedJob] = React.useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (selectedEmployee && selectedJob) {
            onAssign(parseInt(selectedEmployee), parseInt(selectedJob));
        }
    };

    return (
        <form className="assignment-form" onSubmit={handleSubmit}>
            <div className="form-group">
                <label>Select Employee:</label>
                <select
                    value={selectedEmployee}
                    onChange={(e) => setSelectedEmployee(e.target.value)}
                    required
                >
                    <option value="">-- Choose Employee --</option>
                    {employees.map(emp => (
                        <option key={emp.id} value={emp.id}>
                            {emp.name} ({emp.role}) {!emp.availability ? "- Unavailable" : ""}
                        </option>
                    ))}
                </select>
            </div>

            <div className="form-group">
                <label>Select Job:</label>
                <select
                    value={selectedJob}
                    onChange={(e) => setSelectedJob(e.target.value)}
                    required
                >
                    <option value="">-- Choose Job --</option>
                    {jobs.map(job => (
                        <option key={job.id} value={job.id}>
                            {job.name} ({job.startTime} - {job.endTime})
                        </option>
                    ))}
                </select>
            </div>

            <button type="submit" disabled={loading || !selectedEmployee || !selectedJob}>
                {loading ? "Assigning..." : "Assign Employee"}
            </button>
        </form>
    );
};

export default AssignmentForm;
