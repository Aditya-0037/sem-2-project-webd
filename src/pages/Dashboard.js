import React from 'react';
import DashboardCards from '../components/DashboardCards';
import AttendanceChart from '../components/AttendanceChart';
import StudentTable from '../components/StudentTable';
import { calculatePercentage } from '../utils/attendanceUtils';

function Dashboard({ students, onViewDetails }) {
  // Get top 5 students by attendance for quick view
  const sortedStudents = [...students]
    .map((s) => ({
      ...s,
      percentage: calculatePercentage(s.classesAttended, s.totalClasses),
    }))
    .sort((a, b) => b.percentage - a.percentage)
    .slice(0, 5);

  return (
    <div className="page dashboard-page">
      <div className="page-header">
        <h2>Dashboard</h2>
        <p>Overview of student attendance statistics</p>
      </div>

      <DashboardCards students={students} />

      <div className="dashboard-grid">
        <AttendanceChart students={students} />

        <div className="recent-section">
          <h3>Top Students by Attendance</h3>
          {sortedStudents.length === 0 ? (
            <div className="empty-state">
              <p>No students added yet.</p>
            </div>
          ) : (
            <div className="top-students-list">
              {sortedStudents.map((student, index) => {
                const pct = student.percentage;
                const colorClass =
                  pct >= 80 ? 'status-eligible' : pct >= 75 ? 'status-warning' : 'status-short';

                return (
                  <div key={student.id} className="top-student-item">
                    <span className="rank">#{index + 1}</span>
                    <div className="student-info">
                      <button
                        className="link-btn"
                        onClick={() => onViewDetails(student)}
                      >
                        {student.name}
                      </button>
                      <span className="student-dept">{student.department}</span>
                    </div>
                    <span className={`badge ${colorClass}`}>{pct}%</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {students.length > 0 && (
        <div className="dashboard-table-section">
          <h3>All Students</h3>
          <StudentTable
            students={students}
            onEdit={() => {}}
            onDelete={() => {}}
            onViewDetails={onViewDetails}
            sortField="name"
            sortOrder="asc"
            onSort={() => {}}
          />
        </div>
      )}
    </div>
  );
}

export default Dashboard;
