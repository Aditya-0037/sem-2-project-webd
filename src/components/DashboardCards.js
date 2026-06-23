import React from 'react';
import { calculatePercentage } from '../utils/attendanceUtils';

function DashboardCards({ students }) {
  const totalStudents = students.length;

  let totalPercentage = 0;
  let above75 = 0;
  let below75 = 0;

  students.forEach((student) => {
    const pct = calculatePercentage(student.classesAttended, student.totalClasses);
    totalPercentage += pct;
    if (pct >= 75) above75++;
    else below75++;
  });

  const avgAttendance = totalStudents > 0
    ? Math.round((totalPercentage / totalStudents) * 100) / 100
    : 0;

  const cards = [
    {
      title: 'Total Students',
      value: totalStudents,
      icon: '👨‍🎓',
      color: 'card-blue',
    },
    {
      title: 'Average Attendance',
      value: `${avgAttendance}%`,
      icon: '📊',
      color: 'card-purple',
    },
    {
      title: 'Students Above 75%',
      value: above75,
      icon: '✅',
      color: 'card-green',
    },
    {
      title: 'Students Below 75%',
      value: below75,
      icon: '⚠️',
      color: 'card-red',
    },
  ];

  return (
    <div className="dashboard-cards">
      {cards.map((card, index) => (
        <div key={index} className={`card ${card.color}`}>
          <div className="card-icon">{card.icon}</div>
          <div className="card-content">
            <h3 className="card-title">{card.title}</h3>
            <p className="card-value">{card.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default DashboardCards;
