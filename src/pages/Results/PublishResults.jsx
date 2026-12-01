import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import EntityForm from "../../components/common/EntityForm.jsx";
import Header from "../../components/layout/Header.jsx";
import Loader from "../../components/common/Loader.jsx";
import { getExams, getStudents } from "../../utils/recordRepository.js";

export default function PublishResults() {
  const [options, setOptions] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all([getExams(), getStudents()])
      .then(([exams, students]) => {
        if (!active) return;
        setOptions({
          exams: exams.map(({ id, name, courseCode }) => ({ value: String(id), label: `${name}${courseCode ? ` · ${courseCode}` : ""}` })),
          students: students.map(({ id, name, admissionNo }) => ({ value: String(id), label: `${name} · ${admissionNo}` })),
        });
      })
      .catch((requestError) => {
        if (active) setError(requestError.response?.data?.message || "Could not load exams and students from the backend.");
      });
    return () => { active = false; };
  }, []);

  if (error) return <div className="module-page"><Header title="Publish Results" description="Record an exam result for a student." actions={<Link className="button button-outline" to="/results">Back to list</Link>} /><p className="form-error" role="alert">{error}</p></div>;
  if (!options) return <Loader label="Loading exams and students" />;
  if (!options.exams.length || !options.students.length) {
    return <div className="module-page"><Header title="Publish Results" description="Record an exam result for a student." actions={<Link className="button button-outline" to="/results">Back to list</Link>} /><p className="form-error" role="alert">Add at least one exam and one student before publishing a result.</p></div>;
  }

  return <EntityForm title="Publish Results" description="Record a student's marks for an exam." backTo="/results" validate={(values) => Number(values.marks) < 0 ? "Marks cannot be negative." : ""} fields={[{ name: "examId", label: "Exam", type: "select", options: options.exams }, { name: "studentId", label: "Student", type: "select", options: options.students }, { name: "marks", label: "Marks", type: "number", min: 0 }, { name: "grade", label: "Grade", required: false }]} />;
}
