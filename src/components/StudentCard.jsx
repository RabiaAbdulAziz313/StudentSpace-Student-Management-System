import { useState } from "react";

export default function StudentCard({
  student,
  onDelete,
  onToggle,
  onUpdate
}) {
  const [editing, setEditing] = useState(false);

  const [name, setName] = useState(student.name);
  const [course, setCourse] = useState(student.course);
  const [email, setEmail] = useState(student.email || "");

  function save(event) {
    event.preventDefault();

    if (!name.trim() || !course.trim()) {
      return;
    }

    onUpdate(name.trim(), course.trim(), email.trim());
    setEditing(false);
  }

  return (
    <article className="student-row">

      <div className="student-main">

        <div className="student-avatar">
          {student.name.charAt(0).toUpperCase()}
        </div>

        {editing ? (

          <form className="inline-edit" onSubmit={save}>

            <input
              aria-label="Student name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              aria-label="Course"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              required
            />

            <input
              aria-label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email (optional)"
            />

            <div className="row-actions">
              <button className="small-btn primary-btn" type="submit">
                Save
              </button>

              <button
                className="small-btn light-btn"
                type="button"
                onClick={() => setEditing(false)}
              >
                Cancel
              </button>
            </div>

          </form>

        ) : (

          <div className="student-details">
            <strong>{student.name}</strong>
            <span>{student.course}</span>

            {student.email && (
              <small>{student.email}</small>
            )}
          </div>

        )}

      </div>

      {!editing && (
        <>
          <span
            className={`status-pill ${
              student.status === "Active"
                ? "status-active"
                : "status-inactive"
            }`}
          >
            {student.status}
          </span>

          <div className="row-actions">

            <button
              className="small-btn light-btn"
              onClick={() => setEditing(true)}
            >
              Edit
            </button>

            <button
              className="small-btn light-btn"
              onClick={onToggle}
            >
              Change status
            </button>

            <button
              className="small-btn delete-btn"
              onClick={() => {
                if (window.confirm(`Delete ${student.name}?`)) {
                  onDelete();
                }
              }}
            >
              Delete
            </button>

          </div>
        </>
      )}

    </article>
  );
}