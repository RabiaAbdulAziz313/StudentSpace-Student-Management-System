import {
  createContext,
  useContext,
  useState,
  useEffect
} from "react";

const StudentContext = createContext();

export function StudentProvider({ children }) {

  const [students, setStudents] = useState(() => {
    try {
      const savedStudents = localStorage.getItem("students");
      return savedStudents ? JSON.parse(savedStudents) : [];
    } catch {
      return [];
    }
  });

  // Save students in Local Storage
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  // Add Student
  const addStudent = (name, course, email) => {
    const newStudent = {
      id: Date.now(),
      name,
      course,
      email,
      status: "Active",
      attendance: []
    };

    setStudents(prev => [...prev, newStudent]);
  };

  // Delete Student
  const deleteStudent = (id) => {
    setStudents(prev =>
      prev.filter(student => student.id !== id)
    );
  };

  // Update Student
  const updateStudent = (id, name, course, email) => {
    setStudents(prev =>
      prev.map(student =>
        student.id === id
          ? { ...student, name, course, email }
          : student
      )
    );
  };

  // Change Student Status
  const toggleStatus = (id) => {
    setStudents(prev =>
      prev.map(student =>
        student.id === id
          ? {
              ...student,
              status:
                student.status === "Active"
                  ? "Inactive"
                  : "Active"
            }
          : student
      )
    );
  };

  // Mark Attendance
  const markAttendance = (id, date, status) => {
    setStudents(prev =>
      prev.map(student => {
        if (student.id !== id) return student;

        const oldRecords = (student.attendance || [])
          .filter(record => record.date !== date);

        return {
          ...student,
          attendance: [
            ...oldRecords,
            { date, status }
          ]
        };
      })
    );
  };

  return (
    <StudentContext.Provider
      value={{
        students,
        addStudent,
        deleteStudent,
        updateStudent,
        toggleStatus,
        markAttendance
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export function useStudents() {
  return useContext(StudentContext);
}