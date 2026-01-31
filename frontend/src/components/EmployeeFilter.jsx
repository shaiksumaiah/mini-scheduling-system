import React from 'react';

const EmployeeFilter = ({ filters, setFilters, roles }) => {
    return (
        <div className="filter-container">
            <div className="filter-group">
                <label>Search:</label>
                <input
                    type="text"
                    placeholder="Search by name..."
                    value={filters.search}
                    onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                />
            </div>

            <div className="filter-group">
                <label>Role:</label>
                <select
                    value={filters.role}
                    onChange={(e) => setFilters({ ...filters, role: e.target.value })}
                >
                    <option value="All">All Roles</option>
                    {roles.map(role => (
                        <option key={role} value={role}>{role}</option>
                    ))}
                </select>
            </div>

            <div className="filter-group checkbox">
                <label>
                    <input
                        type="checkbox"
                        checked={filters.availableOnly}
                        onChange={(e) => setFilters({ ...filters, availableOnly: e.target.checked })}
                    />
                    Available Only
                </label>
            </div>
        </div>
    );
};

export default EmployeeFilter;
