import React from 'react';
import {
  calculatePercentage,
  calculateLeaveRemaining,
  getAttendanceStatus,
  getAttendanceColorClass,
} from '../utils/attendanceUtils';

function StudentTable({
  students,
  onEdit,
  onDelete,
  onViewDetails,
  sortField,
  sortOrder,
  onSort,
}) {
  const getSortIcon = (field) => {
    if (sortField !== field) return '↕';
    return sortOrder === 'asc' ? '↑' : '↓';
  };

  if (students.length === 0) {
    return (
      <div className="empty-state">
        <p>No students found. Add a new student to get started.</p>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="student-table">
        <thead>
          <tr>
            <th onClick={() => onSort('rollNumber')} className="sortable">
              Roll No. {getSortIcon('rollNumber')}
            </th>
            <th onClick={() => onSort('name')} className="sortable">
              Name {getSortIcon('name')}
            </th>
            <th onClick={() => onSort('department')} className="sortable">
              Department {getSortIcon('department')}
            </th>
            <th>Total Classes</th>
            <th>Attended</th>
            <th onClick={() => onSort('percentage')} className="sortable">
              Attendance % {getSortIcon('percentage')}
            </th>
            <th>Status</th>
            <th>Leave Remaining</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => {
            const percentage = calculatePercentage(
              student.classesAttended,
              student.totalClasses
            );
            const status = getAttendanceStatus(percentage);
            const leaveRemaining = calculateLeaveRemaining(
              student.classesAttended,
              student.totalClasses
            );
            const colorClass = getAttendanceColorClass(percentage);

            return (
              <tr key={student.id}>
                <td>{student.rollNumber}</td>
                <td>
                  <button
                    className="link-btn"
                    onClick={() => onViewDetails(student)}
                  >
                    {student.name}
                  </button>
                </td>
                <td>{student.department}</td>
                <td>{student.totalClasses}</td>
                <td>{student.classesAttended}</td>
                <td>
                  <span className={`badge ${colorClass}`}>{percentage}%</span>
                </td>
                <td>
                  <span className={`status-badge ${colorClass}`}>{status}</span>
                </td>
                <td>
                  {percentage >= 75 ? (
                    <span className="leave-count">{leaveRemaining}</span>
                  ) : (
                    <span className="leave-na">N/A</span>
                  )}
                </td>
                <td>
                  <div className="action-buttons">
                    <button
                      className="btn-action btn-view"
                      onClick={() => onViewDetails(student)}
                      title="View Details"
                    >
                      👁
                    </button>
                    <button
                      className="btn-action btn-edit"
                      onClick={() => onEdit(student)}
                      title="Edit"
                    >
                      ✏️
                    </button>
                    <button
                      className="btn-action btn-delete"
                      onClick={() => onDelete(student)}
                      title="Delete"
                    >
                      🗑
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
