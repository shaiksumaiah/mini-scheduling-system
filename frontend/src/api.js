const API_BASE_URL = 'http://localhost:5000';

export const fetchEmployees = async () => {
    const response = await fetch(`${API_BASE_URL}/employees`);
    if (!response.ok) throw new Error('Failed to fetch employees');
    return response.json();
};

export const fetchJobs = async () => {
    const response = await fetch(`${API_BASE_URL}/jobs`);
    if (!response.ok) throw new Error('Failed to fetch jobs');
    return response.json();
};

export const fetchSchedule = async () => {
    const response = await fetch(`${API_BASE_URL}/schedule`);
    if (!response.ok) throw new Error('Failed to fetch schedule');
    return response.json();
};

export const assignEmployee = async (employeeId, jobId) => {
    const response = await fetch(`${API_BASE_URL}/assign`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ employeeId, jobId }),
    });
    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to assign employee');
    }
    return response.json();
};

export const deleteAssignment = async (assignId) => {
    const response = await fetch(`${API_BASE_URL}/assign/${assignId}`, {
        method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete assignment');
    return response.json();
};
