import { useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [showList, setShowList] = useState(true);

  const addStudent = () => {
    if (name.trim() === "" || age === "") {
      alert("Please enter student name and age");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name,
      age: Number(age),
    };

    setStudents([...students, newStudent]);

    setName("");
    setAge("");
  };

  const removeStudent = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  return (
    <div className="container">

      <h1>Student Directory</h1>

      <div className="form">

        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <button className="addBtn" onClick={addStudent}>
          Add Student
        </button>

      </div>

      <button
        className="toggleBtn"
        onClick={() => setShowList(!showList)}
      >
        {showList ? "Hide List" : "Show List"}
      </button>

      {showList && (

        <div className="studentList">

          {students.length === 0 ? (

            <p className="empty">
              No Students Added
            </p>

          ) : (

            students.map((student) => (

              <div className="studentCard" key={student.id}>

                <div>

                  <h3>{student.name}</h3>

                  <p>
                    {student.age} yrs (
                    {student.age >= 18 ? "Adult" : "Teen"}
                    )
                  </p>

                </div>

                <button
                  className="removeBtn"
                  onClick={() => removeStudent(student.id)}
                >
                  Remove
                </button>

              </div>

            ))

          )}

        </div>

      )}

    </div>
  );
}

export default App;