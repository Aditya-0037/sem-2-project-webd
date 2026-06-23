import React from 'react';
import {
  calculatePercentage,
  getAttendanceStatus,
  getAttendanceColorClass,
  getLeaveMessage,
  formatDate,
} from '../utils/attendanceUtils';

function StudentDetails({ student, onBack }) {
  if (!student) return null;

  const percentage = calculatePercentage(
    student.classesAttended,
    student.totalClasses
  );
  const status = getAttendanceStatus(percentage);
  const colorClass = getAttendanceColorClass(percentage);
  const leaveMessage = getLeaveMessage(
    student.classesAttended,
    student.totalClasses
  );

  const history = student.attendanceHistory || [];

  return (
    <div className="student-details">
      <button className="btn btn-secondary back-btn" onClick={onBack}>
        ← Back
      </button>

      <div className="details-header">
        <h2>{student.name}</h2>
        <span className={`status-badge ${colorClass}`}>{status}</span>
      </div>

      <div className="details-grid">
        {/* Student Information */}
        <div className="details-card">
          <h3>Student Information</h3>
          <div className="info-list">
            <div className="info-item">
              <span className="info-label">Student ID</span>
              <span className="info-value">{student.studentId}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Roll Number</span>
              <span className="info-value">{student.rollNumber}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Department</span>
              <span className="info-value">{student.department}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Semester</span>
              <span className="info-value">{student.semester}</span>
            </div>
          </div>
        </div>

        {/* Attendance Statistics */}
        <div className="details-card">
          <h3>Attendance Statistics</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-value">{student.totalClasses}</span>
              <span className="stat-label">Total Classes</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{student.classesAttended}</span>
              <span className="stat-label">Attended</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">
                {student.totalClasses - student.classesAttended}
              </span>
              <span className="stat-label">Missed</span>
            </div>
            <div className="stat-item">
              <span className={`stat-value ${colorClass}`}>{percentage}%</span>
              <span className="stat-label">Percentage</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="progress-section">
            <div className="progress-header">
              <span>Attendance Progress</span>
              <span>{percentage}%</span>
            </div>
            <div className="progress-bar">
              <div
                className={`progress-fill ${colorClass}`}
                style={{ width: `${Math.min(percentage, 100)}%` }}
              ></div>
              <div className="progress-marker" style={{ left: '75%' }}></div>
            </div>
            <div className="progress-labels">
              <span>0%</span>
              <span className="marker-label">75% (Min)</span>
              <span>100%</span>
            </div>
          </div>
        </div>

        {/* Leave Calculator */}
        <div className="details-card">
          <h3>Leave Calculator</h3>
          <div className={`leave-message ${colorClass}`}>
            {percentage < 75 && (
              <p className="below-criteria">Attendance Below Required Criteria</p>
            )}
            <p>{leaveMessage}</p>
          </div>
        </div>

        {/* Attendance History */}
        <div className="details-card details-card-full">
          <h3>Attendance History</h3>
          {history.length === 0 ? (
            <p className="no-history">No attendance history recorded yet.</p>
          ) : (
            <div className="history-list">
              {history
                .slice()
                .reverse()
                .map((record, index) => (
                  <div key={index} className="history-item">
                    <span className="history-date">{formatDate(record.date)}</span>
                    <span
                      className={`history-status ${
                        record.status === 'present' ? 'present' : 'absent'
                      }`}
                    >
                      {record.status === 'present' ? '✓ Present' : '✕ Absent'}
                    </span>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default StudentDetails;
