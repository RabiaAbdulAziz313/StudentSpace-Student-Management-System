import { useState } from "react";

export default function StudentForm({ onAdd }) {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [email, setEmail] = useState("");

  function submit(event) {
    event.preventDefault();

    if (!name.trim() || !course.trim()) {
      return;
    }

    onAdd(name.trim(), course.trim(), email.trim());

    setName("");
    setCourse("");
    setEmail("");
  }

  return (
    <form className="panel student-form" onSubmit={submit}>

      <div className="panel-heading">
        <div>
          <span className="eyebrow">STUDENT DIRECTORY</span>
          <h2>Add a student</h2>
        </div>

        <span className="heading-icon">＋</span>
      </div>

      <div className="form-grid">

        <label>
          Student name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Ayesha Khan"
            required
          />
        </label>

        <label>
          Course / Program
          <input
            type="text"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            placeholder="e.g. BS Computer Science"
            required
          />
        </label>

        <label className="email-field">
          Email (optional)
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="student@example.com"
          />
        </label>

      </div>

      <button className="primary-btn" type="submit">
        ＋ Add student
      </button>

    </form>
  );
}