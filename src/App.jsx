
import { useEffect, useMemo, useState } from "react";

import Sidebar from "./components/Sidebar";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import Attendance from "./components/Attendance";

import { useStudents } from "./context/StudentContext";

import "./App.css";

export default function App() {

  const {
    students,
    addStudent,
    deleteStudent,
    updateStudent,
    toggleStatus,
    markAttendance
  } = useStudents();

  const [activePage, setActivePage] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.title = "StudentSpace | Student Management";
  }, []);

  const activeCount = students.filter(
    (student) => student.status === "Active"
  ).length;

  const inactiveCount = students.length - activeCount;

  const filteredStudents = useMemo(() =>
    students.filter((student) =>
      `${student.name} ${student.course} ${student.email || ""}`
        .toLowerCase()
        .includes(search.toLowerCase())
    ),
    [students, search]
  );

  return (
    <div className={`app-shell ${theme === "dark" ? "dark-theme" : ""}`}>

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="main-area">

        <header className="topbar">

          <div>
            <span className="topbar-kicker">WELCOME BACK</span>
            <strong>Student Management Portal</strong>
          </div>

          <button
            className="theme-btn"
            onClick={() =>
              setTheme(theme === "light" ? "dark" : "light")
            }
          >
            {theme === "light" ? "☾ Dark mode" : "☀ Light mode"}
          </button>

        </header>

        {activePage === "dashboard" && (

          <div className="content-wrap">

            <div className="page-title">

              <div>
                <span className="eyebrow">OVERVIEW</span>
                <h1>Dashboard</h1>
                <p>Here's what's happening with your students.</p>
              </div>

              <span className="today-label">
                {new Date().toLocaleDateString(undefined, {
                  weekday: "short",
                  day: "numeric",
                  month: "short",
                  year: "numeric"
                })}
              </span>

            </div>

            <div className="stats-grid">

              <div className="stat-card stat-purple">
                <span>Total students</span>
                <strong>{students.length}</strong>
                <small>All registered students</small>
                <div className="stat-symbol">♙</div>
              </div>

              <div className="stat-card">
                <span>Active students</span>
                <strong>{activeCount}</strong>
                <small>Currently active</small>
                <div className="stat-symbol green-symbol">✓</div>
              </div>

              <div className="stat-card">
                <span>Inactive students</span>
                <strong>{inactiveCount}</strong>
                <small>Currently inactive</small>
                <div className="stat-symbol orange-symbol">Ⅱ</div>
              </div>

            </div>

            <StudentForm onAdd={addStudent} />

            <div className="search-wrap">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by student name, course or email..."
              />
              <span>⌕</span>
            </div>

            <StudentList
              students={filteredStudents}
              onDelete={deleteStudent}
              onToggle={toggleStatus}
              onUpdate={updateStudent}
            />

          </div>
        )}

        {activePage === "students" && (

          <div className="content-wrap">

            <div className="page-title">
              <div>
                <span className="eyebrow">STUDENT DIRECTORY</span>
                <h1>Students</h1>
                <p>Add, search, edit and manage student records.</p>
              </div>
            </div>

            <StudentForm onAdd={addStudent} />

            <div className="search-wrap">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search students..."
              />
              <span>⌕</span>
            </div>

            <StudentList
              students={filteredStudents}
              onDelete={deleteStudent}
              onToggle={toggleStatus}
              onUpdate={updateStudent}
            />

          </div>
        )}

        {activePage === "attendance" && (
          <div className="content-wrap">
            <Attendance
              students={students}
              onMark={markAttendance}
            />
          </div>
        )}

        <footer className="app-footer">
          StudentSpace
          <span>•</span>
          Bano Qabil Web Development Assignment
        </footer>

      </main>

    </div>
  );
}
