import React from 'react';
import { Trash2 } from 'lucide-react';

const ScheduleTable = ({ schedule, onDelete }) => {
    if (schedule.length === 0) {
        return <p className="empty-state">No assignments yet.</p>;
    }

    return (
        <div className="table-container">
            <table className="schedule-table">
                <thead>
                    <tr>
                        <th>Employee</th>
                        <th>Role</th>
                        <th>Assigned Job</th>
                        <th>Time Slot</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {schedule.map((item) => (
                        <tr key={item.id}>
                            <td>{item.employeeName}</td>
                            <td><span className={`role-badge ${item.role.toLowerCase()}`}>{item.role}</span></td>
                            <td>{item.jobName}</td>
                            <td>{item.startTime} - {item.endTime}</td>
                            <td>
                                <button
                                    className="delete-btn"
                                    onClick={() => onDelete(item.id)}
                                    title="Remove Assignment"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ScheduleTable;
