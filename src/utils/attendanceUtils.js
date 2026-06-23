/**
 * Attendance utility functions
 * All calculations for percentage, leave, and status
 */

// Calculate attendance percentage
export function calculatePercentage(attended, total) {
  const a = Number(attended) || 0;
  const t = Number(total) || 0;
  if (t === 0) return 0;
  return Math.round((a / t) * 100 * 100) / 100;
}

// Calculate how many more classes a student can miss (when >= 75%)
// Formula: floor((Attended / 0.75) - Total)
export function calculateLeaveRemaining(attended, total) {
  const percentage = calculatePercentage(attended, total);
  if (percentage < 75) return 0;
  const allowed = Math.floor(attended / 0.75 - total);
  return Math.max(0, allowed);
}

// Calculate consecutive classes needed to reach 75% (when < 75%)
// Solving: (attended + x) / (total + x) >= 0.75
// x >= 3 * total - 4 * attended
export function calculateClassesNeededFor75(attended, total) {
  const percentage = calculatePercentage(attended, total);
  if (percentage >= 75) return 0;
  const needed = Math.ceil(3 * total - 4 * attended);
  return Math.max(0, needed);
}

// Get attendance status based on percentage
export function getAttendanceStatus(percentage) {
  if (percentage >= 75) return 'Eligible';
  return 'Short Attendance';
}

// Get color class for attendance percentage
export function getAttendanceColorClass(percentage) {
  if (percentage >= 80) return 'status-eligible';
  if (percentage >= 75) return 'status-warning';
  return 'status-short';
}

// Get leave message for a student
export function getLeaveMessage(attended, total) {
  const percentage = calculatePercentage(attended, total);
  if (percentage >= 75) {
    const leaves = calculateLeaveRemaining(attended, total);
    return `You can miss ${leaves} more classes`;
  }
  const needed = calculateClassesNeededFor75(attended, total);
  return `You need to attend ${needed} more classes continuously to reach 75%`;
}

// Generate unique student ID
export function generateStudentId() {
  return 'STU' + Date.now().toString(36).toUpperCase();
}

// Format date for attendance history
export function formatDate(date) {
  const d = new Date(date);
  return d.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

// Get today's date string
export function getTodayDate() {
  return new Date().toISOString().split('T')[0];
}
