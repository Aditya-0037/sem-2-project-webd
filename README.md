# Student Attendance Management System

A modern responsive web application built with React.js that allows teachers to manage student attendance and allows students to view their attendance percentage.

## Features

- **Dashboard** - Overview with total students, average attendance, and summary cards
- **Student Management** - Add, edit, delete, search, and sort students
- **Attendance Management** - Mark present/absent, bulk updates, increase total classes
- **Analytics** - Attendance analysis with leave calculator
- **Student Details** - Individual student info with attendance history
- **Dark Mode** - Toggle between light and dark themes
- **CSV Import/Export** - Import and export student data
- **LocalStorage** - All data persists after page refresh
- **Responsive Design** - Works on mobile, tablet, and desktop

## Attendance Rules

- Minimum attendance required: **75%**
- Attendance >= 75%: Status = "Eligible"
- Attendance < 75%: Status = "Short Attendance"
- Leave calculation for eligible students
- Classes needed calculation for short attendance students

## Prerequisites

- [Node.js](https://nodejs.org/) (version 14 or higher)
- npm (comes with Node.js)

## Installation & Running

1. Open terminal/command prompt in the project folder

2. Install dependencies:
```
npm install
```

3. Start the development server:
```
npm start
```

4. Open your browser and go to: **http://localhost:3000**

## Project Structure

```
src/
├── components/
│   ├── Navbar.js          - Top navigation bar with search
│   ├── Sidebar.js         - Side navigation menu
│   ├── StudentForm.js     - Add/Edit student modal form
│   ├── StudentTable.js    - Student data table
│   ├── DashboardCards.js  - Dashboard summary cards
│   ├── AttendanceChart.js - Department-wise bar chart
│   ├── StudentDetails.js  - Student detail view page
│   ├── Toast.js           - Toast notifications
│   └── ConfirmDialog.js   - Delete confirmation dialog
│
├── pages/
│   ├── Dashboard.js       - Dashboard page
│   ├── Students.js        - Student management page
│   ├── Attendance.js      - Attendance marking page
│   └── Analytics.js       - Analytics & leave calculator
│
├── utils/
│   ├── attendanceUtils.js - Attendance calculation functions
│   ├── storageUtils.js    - LocalStorage helpers
│   └── csvUtils.js        - CSV import/export helpers
│
├── App.js                 - Main application component
├── App.css                - All application styles
└── index.js               - React entry point
```

## How to Use

### Adding a Student
1. Go to **Students** page
2. Click **+ Add Student**
3. Fill in the form and click **Add Student**

### Marking Attendance
1. Go to **Attendance** page
2. Click **Present** or **Absent** for each student
3. Use **Bulk Update** to mark multiple students at once
4. Click **+ Increase Total Classes** to add a new class day

### Viewing Analytics
1. Go to **Analytics** page
2. See eligible and short attendance students
3. View leave remaining or classes needed

### Export/Import Data
- Click **Export CSV** on Students page to download data
- Click **Import CSV** to upload student data from a CSV file

## Technologies Used

- React.js (JavaScript)
- HTML5
- CSS3
- LocalStorage (Browser API)

## Build for Production

```
npm run build
```

This creates an optimized production build in the `build` folder.
