import StudentCard from "./StudentCard";

export default function StudentList({
  students,
  onDelete,
  onToggle,
  onUpdate
}) {
  return (
    <section className="panel list-panel" id="students">

      <div className="panel-heading list-heading">
        <div>
          <span className="eyebrow">DIRECTORY</span>
          <h2>Registered students</h2>
        </div>

        <span className="count-pill">
          {students.length} students
        </span>
      </div>

      {students.length === 0 ? (

        <div className="empty-state">
          <div className="empty-icon">♙</div>
          <strong>No students found</strong>
          <p>Add a student using the form above.</p>
        </div>

      ) : (

        <div className="student-list">

          {students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}

              onDelete={() => onDelete(student.id)}

              onToggle={() => onToggle(student.id)}

              onUpdate={(name, course, email) =>
                onUpdate(student.id, name, course, email)
              }
            />
          ))}

        </div>

      )}

    </section>
  );
}