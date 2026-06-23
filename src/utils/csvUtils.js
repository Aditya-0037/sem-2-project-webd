/**
 * CSV import/export utilities
 */

import { generateStudentId } from './attendanceUtils';

// Export students to CSV and trigger download
export function exportToCSV(students) {
  const headers = [
    'Student ID',
    'Name',
    'Roll Number',
    'Department',
    'Semester',
    'Classes Attended',
    'Total Classes',
  ];

  const rows = students.map((s) => [
    s.studentId,
    s.name,
    s.rollNumber,
    s.department,
    s.semester,
    s.classesAttended,
    s.totalClasses,
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map((row) => row.map((cell) => `"${cell}"`).join(',')),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', 'students_attendance.csv');
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Parse CSV text and return student objects
export function importFromCSV(csvText) {
  const lines = csvText.trim().split('\n');
  if (lines.length < 2) return [];

  const students = [];

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g);
    if (!values || values.length < 7) continue;

    const clean = values.map((v) => v.replace(/^"|"$/g, '').trim());

    students.push({
      id: Date.now().toString() + i,
      studentId: clean[0] || generateStudentId(),
      name: clean[1],
      rollNumber: clean[2],
      department: clean[3],
      semester: clean[4],
      classesAttended: parseInt(clean[5], 10) || 0,
      totalClasses: parseInt(clean[6], 10) || 0,
      attendanceHistory: [],
    });
  }

  return students;
}
