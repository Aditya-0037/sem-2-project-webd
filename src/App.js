import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Toast from './components/Toast';
import StudentDetails from './components/StudentDetails';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Attendance from './pages/Attendance';
import Analytics from './pages/Analytics';
import {
  loadStudents,
  saveStudents,
  loadDarkMode,
  saveDarkMode,
  getSampleStudents,
} from './utils/storageUtils';
import { getTodayDate } from './utils/attendanceUtils';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [activePage, setActivePage] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load data from localStorage on mount
  useEffect(() => {
    try {
      const savedStudents = loadStudents();
      if (savedStudents.length > 0) {
        setStudents(savedStudents);
      } else {
        const sample = getSampleStudents();
        setStudents(sample);
        saveStudents(sample);
      }

      const savedDarkMode = loadDarkMode();
      setDarkMode(savedDarkMode);
    } catch (error) {
      console.error('Failed to load app data:', error);
      const sample = getSampleStudents();
      setStudents(sample);
      saveStudents(sample);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save students to localStorage whenever they change (after initial load)
  useEffect(() => {
    if (!isLoading && students.length > 0) {
      saveStudents(students);
    }
  }, [students, isLoading]);

  // Apply dark mode class to body
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
    saveDarkMode(darkMode);
  }, [darkMode]);

  // Toast notification helper
  const showToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Student CRUD operations
  const handleAddStudent = (formData, isImport = false) => {
    const newStudent = {
      id: isImport ? formData.id : Date.now().toString(),
      studentId: formData.studentId,
      name: formData.name,
      rollNumber: formData.rollNumber,
      department: formData.department,
      semester: formData.semester,
      classesAttended: formData.classesAttended || 0,
      totalClasses: formData.totalClasses || 0,
      attendanceHistory: formData.attendanceHistory || [],
    };
    setStudents((prev) => [...prev, newStudent]);
  };

  const handleUpdateStudent = (id, formData) => {
    setStudents((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              studentId: formData.studentId,
              name: formData.name,
              rollNumber: formData.rollNumber,
              department: formData.department,
              semester: formData.semester,
            }
          : s
      )
    );
  };

  const handleDeleteStudent = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  // Attendance operations
  const handleMarkAttendance = (studentId, status) => {
    const today = getTodayDate();
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id !== studentId) return s;

        const history = [...(s.attendanceHistory || [])];
        const existingIndex = history.findIndex((h) => h.date === today);

        let newAttended = s.classesAttended;
        let newTotal = s.totalClasses;

        if (existingIndex >= 0) {
          const oldStatus = history[existingIndex].status;
          if (oldStatus === 'present' && status === 'absent') {
            newAttended = Math.max(0, newAttended - 1);
          } else if (oldStatus === 'absent' && status === 'present') {
            newAttended = newAttended + 1;
          }
          history[existingIndex] = { date: today, status };
        } else {
          newTotal = newTotal + 1;
          if (status === 'present') {
            newAttended = newAttended + 1;
          }
          history.push({ date: today, status });
        }

        return {
          ...s,
          classesAttended: newAttended,
          totalClasses: newTotal,
          attendanceHistory: history,
        };
      })
    );
  };

  const handleIncreaseTotalClasses = () => {
    const today = getTodayDate();
    setStudents((prev) =>
      prev.map((s) => {
        const history = [...(s.attendanceHistory || [])];
        const alreadyMarked = history.some((h) => h.date === today);
        if (alreadyMarked) return s;

        history.push({ date: today, status: 'absent' });
        return {
          ...s,
          totalClasses: s.totalClasses + 1,
          attendanceHistory: history,
        };
      })
    );
  };

  const handleBulkUpdate = (studentIds, status) => {
    const today = getTodayDate();
    setStudents((prev) =>
      prev.map((s) => {
        if (!studentIds.includes(s.id)) return s;

        const history = [...(s.attendanceHistory || [])];
        const existingIndex = history.findIndex((h) => h.date === today);

        let newAttended = s.classesAttended;
        let newTotal = s.totalClasses;

        if (existingIndex >= 0) {
          const oldStatus = history[existingIndex].status;
          if (oldStatus === 'present' && status === 'absent') {
            newAttended = Math.max(0, newAttended - 1);
          } else if (oldStatus === 'absent' && status === 'present') {
            newAttended = newAttended + 1;
          }
          history[existingIndex] = { date: today, status };
        } else {
          newTotal = newTotal + 1;
          if (status === 'present') {
            newAttended = newAttended + 1;
          }
          history.push({ date: today, status });
        }

        return {
          ...s,
          classesAttended: newAttended,
          totalClasses: newTotal,
          attendanceHistory: history,
        };
      })
    );
  };

  const handleViewDetails = (student) => {
    setSelectedStudent(student);
    setActivePage('details');
  };

  const handleBackFromDetails = () => {
    setSelectedStudent(null);
    setActivePage('students');
  };

  const renderPage = () => {
    if (activePage === 'details' && selectedStudent) {
      const current = students.find((s) => s.id === selectedStudent.id) || selectedStudent;
      return <StudentDetails student={current} onBack={handleBackFromDetails} />;
    }

    switch (activePage) {
      case 'dashboard':
        return <Dashboard students={students} onViewDetails={handleViewDetails} />;
      case 'students':
        return (
          <Students
            students={students}
            searchQuery={searchQuery}
            onAddStudent={handleAddStudent}
            onUpdateStudent={handleUpdateStudent}
            onDeleteStudent={handleDeleteStudent}
            onViewDetails={handleViewDetails}
            showToast={showToast}
          />
        );
      case 'attendance':
        return (
          <Attendance
            students={students}
            searchQuery={searchQuery}
            onMarkAttendance={handleMarkAttendance}
            onIncreaseTotalClasses={handleIncreaseTotalClasses}
            onBulkUpdate={handleBulkUpdate}
            showToast={showToast}
          />
        );
      case 'analytics':
        return (
          <Analytics
            students={students}
            searchQuery={searchQuery}
            onViewDetails={handleViewDetails}
          />
        );
      default:
        return <Dashboard students={students} onViewDetails={handleViewDetails} />;
    }
  };

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner"></div>
        <p>Loading Attendance Manager...</p>
      </div>
    );
  }

  return (
    <div className={`app ${darkMode ? 'dark' : ''}`}>
      <Sidebar
        activePage={activePage === 'details' ? 'students' : activePage}
        onPageChange={setActivePage}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="main-content">
        <Navbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode(!darkMode)}
          onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
        />

        <main className="content-area">{renderPage()}</main>
      </div>

      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
}

export default App;
