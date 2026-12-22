import { useState } from "react";
import "./App.css";

const GRADES = Array.from({ length: 12 }, (_, i) => i + 1);

const emptyForm = { name: "", age: "", grade: "" };

function App() {
  const [form, setForm] = useState(emptyForm);
  const [students, setStudents] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); 
    if (!form.name.trim()) return; 

    const newStudent = {
      id: Date.now(),
      name: form.name.trim(),
      age: form.age,
      grade: form.grade,
    };
    setStudents([...students, newStudent]);
    setForm(emptyForm); 
  };

  const handleClear = () => setForm(emptyForm);

  const handleRemove = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  return (
    <div className="page">
      <div className="card">
        <h1>Student Entry Form</h1>
        <p className="subtitle">Add students and review the list below.</p>

        <form onSubmit={handleSubmit}>
          <div className="fields">
            <div className="field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="e.g. MS Dhoni"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="age">Age</label>
              <input
                id="age"
                type="number"
                name="age"
                min="1"
                placeholder="e.g. 14"
                value={form.age}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="grade">Grade</label>
              <select
                id="grade"
                name="grade"
                value={form.grade}
                onChange={handleChange}
                required
              >
                <option value="">Select grade</option>
                {GRADES.map((g) => (
                  <option key={g} value={g}>
                    {`Class ${g}`}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="actions">
            <button type="submit" className="add-btn">
              Add Student
            </button>
            <button type="button" className="clear-btn" onClick={handleClear}>
              Clear
            </button>
          </div>
        </form>

        <div className="list">
          {students.length === 0 ? (
            <div className="empty">No students added yet.</div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Grade</th>
                    <th aria-label="Actions"></th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((s) => (
                    <tr key={s.id}>
                      <td>{s.name}</td>
                      <td>{s.age}</td>
                      <td>{`Class ${s.grade}`}</td>
                      <td>
                        <button
                          type="button"
                          className="remove-btn"
                          onClick={() => handleRemove(s.id)}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;