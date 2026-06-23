import React from 'react';

function Sidebar({ activePage, onPageChange, isOpen, onClose }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'students', label: 'Students', icon: '👨‍🎓' },
    { id: 'attendance', label: 'Attendance', icon: '📋' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
  ];

  const handleClick = (pageId) => {
    onPageChange(pageId);
    onClose();
  };

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose}></div>}
      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-header">
          <h2>SAMS</h2>
          <p>Student Attendance</p>
        </div>
        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={`sidebar-link ${activePage === item.id ? 'active' : ''}`}
              onClick={() => handleClick(item.id)}
            >
              <span className="sidebar-icon">{item.icon}</span>
              <span className="sidebar-label">{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-footer">
          <p>Min. Attendance: 75%</p>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
