import React from 'react';
import { calculatePercentage } from '../utils/attendanceUtils';

function AttendanceChart({ students }) {
  if (students.length === 0) {
    return (
      <div className="chart-container">
        <h3>Attendance Overview</h3>
        <div className="empty-state">
          <p>No data available for chart.</p>
        </div>
      </div>
    );
  }

  // Group students by department
  const deptData = {};
  students.forEach((student) => {
    const dept = student.department;
    if (!deptData[dept]) {
      deptData[dept] = { total: 0, count: 0 };
    }
    deptData[dept].total += calculatePercentage(
      student.classesAttended,
      student.totalClasses
    );
    deptData[dept].count += 1;
  });

  const chartData = Object.entries(deptData).map(([dept, data]) => ({
    department: dept,
    avgPercentage: Math.round((data.total / data.count) * 100) / 100,
  }));

  const maxPercentage = 100;

  return (
    <div className="chart-container">
      <h3>Department-wise Attendance</h3>
      <div className="bar-chart">
        {chartData.map((item, index) => {
          const height = (item.avgPercentage / maxPercentage) * 100;
          const barColor =
            item.avgPercentage >= 80
              ? 'bar-green'
              : item.avgPercentage >= 75
              ? 'bar-orange'
              : 'bar-red';

          return (
            <div key={index} className="bar-item">
              <div className="bar-wrapper">
                <div
                  className={`bar ${barColor}`}
                  style={{ height: `${height}%` }}
                >
                  <span className="bar-label">{item.avgPercentage}%</span>
                </div>
              </div>
              <span className="bar-dept">{item.department}</span>
            </div>
          );
        })}
      </div>
      <div className="chart-legend">
        <span className="legend-item">
          <span className="legend-color bar-green"></span> ≥80%
        </span>
        <span className="legend-item">
          <span className="legend-color bar-orange"></span> 75-80%
        </span>
        <span className="legend-item">
          <span className="legend-color bar-red"></span> &lt;75%
        </span>
      </div>
    </div>
  );
}

export default AttendanceChart;
