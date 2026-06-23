import React, { useState } from 'react';
import {
  calculatePercentage,
  getAttendanceStatus,
  getAttendanceColorClass,
  getTodayDate,
} from '../utils/attendanceUtils';

function Attendance({
  students,
  searchQuery,
  onMarkAttendance,
  onIncreaseTotalClasses,
  onBulkUpdate,
  showToast,
}) {
  const [bulkStatus, setBulkStatus] = useState('present');
  const [selectedStudents, setSelectedStudents] = useState([]);

  const filteredStudents = students.filter((student) => {
    const query = (searchQuery || '').toLowerCase();
    return (
      (student.name || '').toLowerCase().includes(query) ||
      (student.rollNumber || '').toLowerCase().includes(query)
    );
  });

  const handleMarkPresent = (studentId) => {
    onMarkAttendance(studentId, 'present');
    showToast('Marked as Present!', 'success');
  };

  const handleMarkAbsent = (studentId) => {
    onMarkAttendance(studentId, 'absent');
    showToast('Marked as Absent!', 'info');
  };

  const handleIncreaseClasses = () => {
    onIncreaseTotalClasses();
    showToast('Total classes increased for all students!', 'success');
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedStudents(filteredStudents.map((s) => s.id));
    } else {
      setSelectedStudents([]);
    }
  };

  const handleSelectStudent = (studentId) => {
    setSelectedStudents((prev) => {
      if (prev.includes(studentId)) {
        return prev.filter((id) => id !== studentId);
      }
      return [...prev, studentId];
    });
  };

  const handleBulkUpdate = () => {
    if (selectedStudents.length === 0) {
      showToast('Please select at least one student!', 'warning');
      return;
    }
    onBulkUpdate(selectedStudents, bulkStatus);
    showToast(
      `Bulk update: ${selectedStudents.length} students marked as ${bulkStatus}!`,
      'success'
    );
    setSelectedStudents([]);
  };

  const today = getTodayDate();

  return (
    <div className="page attendance-page">
      <div className="page-header">
        <div>
          <h2>Attendance Management</h2>
          <p>Mark attendance for today: {today}</p>
        </div>
        <div className="page-actions">
          <button className="btn btn-primary" onClick={handleIncreaseClasses}>
            + Increase Total Classes
          </button>
        </div>
      </div>

      {/* Bulk Update Section */}
      <div className="bulk-section card">
        <h3>Bulk Attendance Update</h3>
        <div className="bulk-controls">
          <select
            value={bulkStatus}
            onChange={(e) => setBulkStatus(e.target.value)}
            className="bulk-select"
          >
            <option value="present">Mark Present</option>
            <option value="absent">Mark Absent</option>
          </select>
          <button className="btn btn-primary" onClick={handleBulkUpdate}>
            Apply to Selected ({selectedStudents.length})
          </button>
        </div>
      </div>

      {filteredStudents.length === 0 ? (
        <div className="empty-state">
          <p>No students found. Add students first.</p>
        </div>
      ) : (
        <div className="attendance-grid">
          {filteredStudents.map((student) => {
            const percentage = calculatePercentage(
              student.classesAttended,
              student.totalClasses
            );
            const status = getAttendanceStatus(percentage);
            const colorClass = getAttendanceColorClass(percentage);
            const isSelected = selectedStudents.includes(student.id);

            return (
              <div
                key={student.id}
                className={`attendance-card ${isSelected ? 'selected' : ''}`}
              >
                <div className="attendance-card-header">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => handleSelectStudent(student.id)}
                  />
                  <div className="attendance-student-info">
                    <h4>{student.name}</h4>
                    <span>{student.rollNumber} | {student.department}</span>
                  </div>
                  <span className={`status-badge ${colorClass}`}>{status}</span>
                </div>

                <div className="attendance-stats">
                  <div className="att-stat">
                    <span className="att-stat-value">{student.classesAttended}</span>
                    <span className="att-stat-label">Attended</span>
                  </div>
                  <div className="att-stat">
                    <span className="att-stat-value">{student.totalClasses}</span>
                    <span className="att-stat-label">Total</span>
                  </div>
                  <div className="att-stat">
                    <span className={`att-stat-value ${colorClass}`}>
                      {percentage}%
                    </span>
                    <span className="att-stat-label">Percentage</span>
                  </div>
                </div>

                <div className="progress-bar small">
                  <div
                    className={`progress-fill ${colorClass}`}
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  ></div>
                </div>

                <div className="attendance-actions">
                  <button
                    className="btn btn-present"
                    onClick={() => handleMarkPresent(student.id)}
                  >
                    ✓ Present
                  </button>
                  <button
                    className="btn btn-absent"
                    onClick={() => handleMarkAbsent(student.id)}
                  >
                    ✕ Absent
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {filteredStudents.length > 0 && (
        <div className="select-all-bar">
          <label>
            <input
              type="checkbox"
              checked={selectedStudents.length === filteredStudents.length}
              onChange={handleSelectAll}
            />
            Select All ({filteredStudents.length} students)
          </label>
        </div>
      )}
    </div>
  );
}

export default Attendance;
