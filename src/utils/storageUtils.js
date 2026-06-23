/**
 * LocalStorage utilities for persisting student data
 */

const STORAGE_KEY = 'attendance_students';
const THEME_KEY = 'attendance_dark_mode';

// Ensure each student has all required fields
function normalizeStudent(student) {
  if (!student || typeof student !== 'object') return null;

  return {
    id: student.id ? String(student.id) : Date.now().toString(),
    studentId: student.studentId ? String(student.studentId) : 'STU' + Date.now(),
    name: student.name ? String(student.name) : 'Unknown',
    rollNumber: student.rollNumber ? String(student.rollNumber) : '',
    department: student.department ? String(student.department) : '',
    semester: student.semester ? String(student.semester) : '',
    classesAttended: Number(student.classesAttended) || 0,
    totalClasses: Number(student.totalClasses) || 0,
    attendanceHistory: Array.isArray(student.attendanceHistory)
      ? student.attendanceHistory
      : [],
  };
}

// Load students from localStorage
export function loadStudents() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed)) {
        return parsed.map(normalizeStudent).filter(Boolean);
      }
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch (error) {
    console.error('Error loading students:', error);
    localStorage.removeItem(STORAGE_KEY);
  }
  return [];
}

// Save students to localStorage
export function saveStudents(students) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  } catch (error) {
    console.error('Error saving students:', error);
  }
}

// Load dark mode preference
export function loadDarkMode() {
  return localStorage.getItem(THEME_KEY) === 'true';
}

// Save dark mode preference
export function saveDarkMode(isDark) {
  localStorage.setItem(THEME_KEY, isDark.toString());
}

// Sample data for first-time users
export function getSampleStudents() {
  return [
    {
      id: '1',
      studentId: 'STU001',
      name: 'Rahul Sharma',
      rollNumber: 'CS101',
      department: 'Computer Science',
      semester: '4',
      classesAttended: 38,
      totalClasses: 45,
      attendanceHistory: [
        { date: '2026-06-01', status: 'present' },
        { date: '2026-06-02', status: 'present' },
        { date: '2026-06-03', status: 'absent' },
        { date: '2026-06-04', status: 'present' },
        { date: '2026-06-05', status: 'present' },
      ],
    },
    {
      id: '2',
      studentId: 'STU002',
      name: 'Priya Patel',
      rollNumber: 'CS102',
      department: 'Computer Science',
      semester: '4',
      classesAttended: 30,
      totalClasses: 45,
      attendanceHistory: [
        { date: '2026-06-01', status: 'present' },
        { date: '2026-06-02', status: 'absent' },
        { date: '2026-06-03', status: 'absent' },
        { date: '2026-06-04', status: 'present' },
        { date: '2026-06-05', status: 'absent' },
      ],
    },
    {
      id: '3',
      studentId: 'STU003',
      name: 'Amit Kumar',
      rollNumber: 'ME201',
      department: 'Mechanical',
      semester: '3',
      classesAttended: 40,
      totalClasses: 42,
      attendanceHistory: [
        { date: '2026-06-01', status: 'present' },
        { date: '2026-06-02', status: 'present' },
        { date: '2026-06-03', status: 'present' },
        { date: '2026-06-04', status: 'present' },
        { date: '2026-06-05', status: 'present' },
      ],
    },
    {
      id: '4',
      studentId: 'STU004',
      name: 'Sneha Reddy',
      rollNumber: 'EC103',
      department: 'Electronics',
      semester: '2',
      classesAttended: 28,
      totalClasses: 40,
      attendanceHistory: [
        { date: '2026-06-01', status: 'present' },
        { date: '2026-06-02', status: 'present' },
        { date: '2026-06-03', status: 'present' },
        { date: '2026-06-04', status: 'absent' },
        { date: '2026-06-05', status: 'present' },
      ],
    },
    {
      id: '5',
      studentId: 'STU005',
      name: 'Vikram Singh',
      rollNumber: 'IT104',
      department: 'Information Technology',
      semester: '5',
      classesAttended: 35,
      totalClasses: 50,
      attendanceHistory: [
        { date: '2026-06-01', status: 'absent' },
        { date: '2026-06-02', status: 'present' },
        { date: '2026-06-03', status: 'present' },
        { date: '2026-06-04', status: 'absent' },
        { date: '2026-06-05', status: 'present' },
      ],
    },
  ];
}
