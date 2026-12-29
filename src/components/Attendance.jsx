import { useState } from "react";

export default function Attendance({ students, onMark }) {

  const [date, setDate] = useState(
    new Date().toISOString().slice(0, 10)
  );

  const todayRecords = students.reduce(
    (total, student) => {

      const record = (student.attendance || []).find(
        (item) => item.date === date
      );

      if (record?.status === "Present") {
        total.present += 1;
      }

      if (record?.status === "Absent") {
        total.absent += 1;
      }

      return total;

    },
    { present: 0, absent: 0 }
  );

  return (
    <section className="page-section" id="attendance">

      <div className="page-title">

        <div>
          <span className="eyebrow">CLASS TRACKING</span>
          <h1>Attendance</h1>
          <p>Mark each student's attendance for a selected date.</p>
        </div>

        <label className="date-control">
          Select date

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>

      </div>

      <div className="stats-grid attendance-stats">

        <div className="stat-card">
          <span>Present</span>
          <strong>{todayRecords.present}</strong>
          <small>On selected date</small>
        </div>

        <div className="stat-card">
          <span>Absent</span>
          <strong>{todayRecords.absent}</strong>
          <small>On selected date</small>
        </div>

        <div className="stat-card">
          <span>Not marked</span>
          <strong>
            {Math.max(
              0,
              students.length -
              todayRecords.present -
              todayRecords.absent
            )}
          </strong>
          <small>Awaiting attendance</small>
        </div>

      </div>

      <div className="panel">

        <div className="panel-heading">
          <div>
            <span className="eyebrow">DAILY REGISTER</span>
            <h2>Student attendance</h2>
          </div>
        </div>

        {students.length === 0 ? (

          <div className="empty-state">
            <strong>No students yet</strong>
            <p>Add students before taking attendance.</p>
          </div>

        ) : (

          students.map((student) => {

            const record = (student.attendance || []).find(
              (item) => item.date === date
            );

            return (
              <div className="attendance-row" key={student.id}>

                <div>
                  <strong>{student.name}</strong>
                  <small>{student.course}</small>
                </div>

                <div className="attendance-actions">

                  <button
                    className={`small-btn ${
                      record?.status === "Present"
                        ? "present-selected"
                        : "light-btn"
                    }`}
                    onClick={() =>
                      onMark(student.id, date, "Present")
                    }
                  >
                    Present
                  </button>

                  <button
                    className={`small-btn ${
                      record?.status === "Absent"
                        ? "absent-selected"
                        : "light-btn"
                    }`}
                    onClick={() =>
                      onMark(student.id, date, "Absent")
                    }
                  >
                    Absent
                  </button>

                </div>

              </div>
            );
          })

        )}

      </div>

    </section>
  );
}