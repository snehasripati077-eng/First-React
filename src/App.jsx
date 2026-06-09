import { useState } from "react";
import "./App.css";
function App() {
  const [studentName, setStudentName] = useState({
    name: "",
    age: " ",
    course: ""
  });
  const [studentRecords, setStudentRecords] = useState([]);
  const handleChange = (e) => {
    setStudentName({ ...studentName, [e.target.name]: e.target.value, });
  };
  const addStudent = () => {
    if (!studentName.name || !studentName.age || !studentName.course) {
      alert("Please fill all the fields");
      return; 
    }
    setStudentRecords([...studentRecords, studentName]);
    setStudentName({ name: "", age: "", course: "" });
  };
  return (
    <div>
      <header className="header">
        <h1>Student Management Portal</h1>
        <nav>
          <a href="#home">Home</a>
          <a href="#students">Students</a>
          <a href="#courses">Courses</a> 
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero">
        <h2>Welcome to the Student Management Portal</h2>
        <p>Manage your students and courses efficiently.</p>
      </section>

      <section className="cards">
        <div className="card">
          <h3>Student</h3>
          <p>Total student records managed  in one place.</p>
        </div>

        <div className="card">
          <h3>Course</h3>
          <p>Track enrolled courses and batches.</p>
        </div>

        <div className="card">
          <h3>Reports</h3>
          <p>Generate and view detailed reports.</p>
        </div> 
      </section>
      <section className="form-container">
        <h2>Add Student</h2>
        <form>
          <input
            type="text"
            name="name"
            placeholder="Student Name"
            value={studentName.name}
            onChange={handleChange}
          />
          <input
            type="number"
            name="age"
            placeholder="Age"
            value={studentName.age}
            onChange={handleChange}
          />
          <input
            type="text"
            name="course"
            placeholder="Course"
            value={studentName.course}
            onChange={handleChange}
          />
          <button type="button" onClick={addStudent}>
            Add Student
          </button>
        </form>
      </section>

      <section className="table-container">
        <h2>Student Records</h2>
        {studentRecords.length === 0 ? (
          <p>No student records available.</p>
        ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Course</th>
            </tr>
          </thead>
          <tbody>
            {studentRecords.map((student, index) => (
              <tr key={index}>
                <td>{student.name}</td>
                <td>{student.age}</td>
                <td>{student.course}</td>
              </tr>
            ))}
          </tbody>
        </table>
        )}
      </section>

      <section className="links"> 
        <h2>Learning Resources</h2>
        <a href="https://react.dev"
          target="_blank"
          rel=" noreferrer">React Documentation</a>
          <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript"
          target="_blank"
          rel="noreferrer">JavaScript MDN</a>
          <a href="https://www.w3schools.com/css/"
          target="_blank"
          rel="noreferrer">CSS Tutorials</a>
      </section>
      <footer className="footer">
        <p>&copy; 2026 Student Management Portal. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;

