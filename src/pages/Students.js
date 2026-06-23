import React, { useState } from 'react';
import StudentTable from '../components/StudentTable';
import StudentForm from '../components/StudentForm';
import ConfirmDialog from '../components/ConfirmDialog';
import { calculatePercentage } from '../utils/attendanceUtils';
import { exportToCSV, importFromCSV } from '../utils/csvUtils';

function Students({
  students,
  searchQuery,
  onAddStudent,
  onUpdateStudent,
  onDeleteStudent,
  onViewDetails,
  showToast,
}) {
  const [showForm, setShowForm] = useState(false);
  const [editStudent, setEditStudent] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [sortField, setSortField] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');

  // Filter students by search query
  const filteredStudents = students.filter((student) => {
    const query = (searchQuery || '').toLowerCase();
    return (
      (student.name || '').toLowerCase().includes(query) ||
      (student.rollNumber || '').toLowerCase().includes(query) ||
      (student.department || '').toLowerCase().includes(query)
    );
  });

  // Sort students
  const sortedStudents = [...filteredStudents].sort((a, b) => {
    let valA, valB;

    if (sortField === 'percentage') {
      valA = calculatePercentage(a.classesAttended, a.totalClasses);
      valB = calculatePercentage(b.classesAttended, b.totalClasses);
    } else {
      valA = (a[sortField] || '').toString().toLowerCase();
      valB = (b[sortField] || '').toString().toLowerCase();
    }

    if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
    if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const handleAdd = () => {
    setEditStudent(null);
    setShowForm(true);
  };

  const handleEdit = (student) => {
    setEditStudent(student);
    setShowForm(true);
  };

  const handleFormSubmit = (formData) => {
    if (editStudent) {
      onUpdateStudent(editStudent.id, formData);
      showToast('Student updated successfully!', 'success');
    } else {
      onAddStudent(formData);
      showToast('Student added successfully!', 'success');
    }
  };

  const handleDeleteConfirm = () => {
    if (deleteTarget) {
      onDeleteStudent(deleteTarget.id);
      showToast('Student deleted successfully!', 'success');
      setDeleteTarget(null);
    }
  };

  const handleExport = () => {
    if (students.length === 0) {
      showToast('No students to export!', 'warning');
      return;
    }
    exportToCSV(students);
    showToast('Data exported to CSV!', 'success');
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const imported = importFromCSV(event.target.result);
      if (imported.length === 0) {
        showToast('No valid data found in CSV!', 'error');
        return;
      }
      imported.forEach((student) => onAddStudent(student, true));
      showToast(`${imported.length} students imported!`, 'success');
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="page students-page">
      <div className="page-header">
        <div>
          <h2>Student Management</h2>
          <p>Add, edit, and manage student records</p>
        </div>
        <div className="page-actions">
          <label className="btn btn-secondary import-btn">
            Import CSV
            <input type="file" accept=".csv" onChange={handleImport} hidden />
          </label>
          <button className="btn btn-secondary" onClick={handleExport}>
            Export CSV
          </button>
          <button className="btn btn-primary" onClick={handleAdd}>
            + Add Student
          </button>
        </div>
      </div>

      <div className="students-count">
        Showing {sortedStudents.length} of {students.length} students
      </div>

      <StudentTable
        students={sortedStudents}
        onEdit={handleEdit}
        onDelete={(student) => setDeleteTarget(student)}
        onViewDetails={onViewDetails}
        sortField={sortField}
        sortOrder={sortOrder}
        onSort={handleSort}
      />

      <StudentForm
        isOpen={showForm}
        onClose={() => setShowForm(false)}
        onSubmit={handleFormSubmit}
        editStudent={editStudent}
      />

      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Delete Student"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

export default Students;
