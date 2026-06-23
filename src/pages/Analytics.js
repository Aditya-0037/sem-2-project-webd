import React from 'react';
import {
  calculatePercentage,
  calculateLeaveRemaining,
  calculateClassesNeededFor75,
  getAttendanceStatus,
  getAttendanceColorClass,
  getLeaveMessage,
} from '../utils/attendanceUtils';
import AttendanceChart from '../components/AttendanceChart';

function Analytics({ students, searchQuery, onViewDetails }) {
  const filteredStudents = students.filter((student) => {
    const query = (searchQuery || '').toLowerCase();
    return (
      (student.name || '').toLowerCase().includes(query) ||
      (student.rollNumber || '').toLowerCase().includes(query) ||
      (student.department || '').toLowerCase().includes(query)
    );
  });

  const eligibleStudents = filteredStudents.filter(
    (s) => calculatePercentage(s.classesAttended, s.totalClasses) >= 75
  );

  const shortStudents = filteredStudents.filter(
    (s) => calculatePercentage(s.classesAttended, s.totalClasses) < 75
  );

  return (
    <div className="page analytics-page">
      <div className="page-header">
        <h2>Attendance Analytics</h2>
        <p>Detailed attendance analysis and leave calculations</p>
      </div>

      <AttendanceChart students={students} />

      {/* Eligible Students */}
      <div className="analytics-section">
        <h3 className="section-title eligible-title">
          Eligible Students ({eligibleStudents.length})
        </h3>
        {eligibleStudents.length === 0 ? (
          <div className="empty-state">
            <p>No eligible students found.</p>
          </div>
        ) : (
          <div className="analytics-grid">
            {eligibleStudents.map((student) => {
              const percentage = calculatePercentage(
                student.classesAttended,
                student.totalClasses
              );
              const leaveRemaining = calculateLeaveRemaining(
                student.classesAttended,
                student.totalClasses
              );
              const colorClass = getAttendanceColorClass(percentage);

              return (
                <div key={student.id} className="analytics-card">
                  <div className="analytics-card-header">
                    <button
                      className="link-btn"
                      onClick={() => onViewDetails(student)}
                    >
                      {student.name}
                    </button>
                    <span className={`badge ${colorClass}`}>{percentage}%</span>
                  </div>
                  <p className="analytics-roll">{student.rollNumber}</p>
                  <div className="progress-bar small">
                    <div
                      className={`progress-fill ${colorClass}`}
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    ></div>
                  </div>
                  <p className="leave-info eligible-msg">
                    You can miss {leaveRemaining} more classes
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Short Attendance Students */}
      <div className="analytics-section">
        <h3 className="section-title short-title">
          Short Attendance ({shortStudents.length})
        </h3>
        {shortStudents.length === 0 ? (
          <div className="empty-state">
            <p>All students meet the attendance criteria!</p>
          </div>
        ) : (
          <div className="analytics-grid">
            {shortStudents.map((student) => {
              const percentage = calculatePercentage(
                student.classesAttended,
                student.totalClasses
              );
              const classesNeeded = calculateClassesNeededFor75(
                student.classesAttended,
                student.totalClasses
              );
              const leaveMessage = getLeaveMessage(
                student.classesAttended,
                student.totalClasses
              );

              return (
                <div key={student.id} className="analytics-card short-card">
                  <div className="analytics-card-header">
                    <button
                      className="link-btn"
                      onClick={() => onViewDetails(student)}
                    >
                      {student.name}
                    </button>
                    <span className="badge status-short">{percentage}%</span>
                  </div>
                  <p className="analytics-roll">{student.rollNumber}</p>
                  <div className="progress-bar small">
                    <div
                      className="progress-fill status-short"
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    ></div>
                  </div>
                  <p className="below-criteria-text">
                    Attendance Below Required Criteria
                  </p>
                  <p className="leave-info short-msg">{leaveMessage}</p>
                  <p className="classes-needed">
                    Classes needed: <strong>{classesNeeded}</strong>
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Summary Table */}
      <div className="analytics-table-section">
        <h3>Complete Analytics Summary</h3>
        <div className="table-container">
          <table className="student-table">
            <thead>
              <tr>
                <th>Roll No.</th>
                <th>Name</th>
                <th>Attended</th>
                <th>Total</th>
                <th>Percentage</th>
                <th>Status</th>
                <th>Leave / Classes Needed</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => {
                const percentage = calculatePercentage(
                  student.classesAttended,
                  student.totalClasses
                );
                const status = getAttendanceStatus(percentage);
                const colorClass = getAttendanceColorClass(percentage);
                const leaveRemaining = calculateLeaveRemaining(
                  student.classesAttended,
                  student.totalClasses
                );
                const classesNeeded = calculateClassesNeededFor75(
                  student.classesAttended,
                  student.totalClasses
                );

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
                    <td>{student.classesAttended}</td>
                    <td>{student.totalClasses}</td>
                    <td>
                      <span className={`badge ${colorClass}`}>{percentage}%</span>
                    </td>
                    <td>
                      <span className={`status-badge ${colorClass}`}>{status}</span>
                    </td>
                    <td>
                      {percentage >= 75 ? (
                        <span className="leave-count">
                          Can miss {leaveRemaining} classes
                        </span>
                      ) : (
                        <span className="classes-needed-text">
                          Need {classesNeeded} classes
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
