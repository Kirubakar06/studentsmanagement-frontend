import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import EntityForm from "../../components/common/EntityForm.jsx";
import Header from "../../components/layout/Header.jsx";
import Loader from "../../components/common/Loader.jsx";
import { getCourses } from "../../utils/recordRepository.js";

export default function AddExam() {
  const [courses, setCourses] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getCourses()
      .then((items) => {
        if (active) setCourses(items.map(({ id, code, name }) => ({ value: String(id), label: `${code} · ${name}` })));
      })
      .catch((requestError) => {
        if (active) setError(requestError.response?.data?.message || "Could not load courses from the backend.");
      });
    return () => { active = false; };
  }, []);

  if (error) return <div className="module-page"><Header title="Create Exam" description="Schedule an assessment for a course." actions={<Link className="button button-outline" to="/exams">Back to list</Link>} /><p className="form-error" role="alert">{error}</p></div>;
  if (!courses) return <Loader label="Loading courses" />;
  if (!courses.length) return <div className="module-page"><Header title="Create Exam" description="Schedule an assessment for a course." actions={<Link className="button button-outline" to="/exams">Back to list</Link>} /><p className="form-error" role="alert">Create a course before scheduling an exam.</p></div>;

  return <EntityForm title="Create Exam" description="Schedule an assessment for a course." backTo="/exams" fields={[{ name: "name", label: "Exam name" }, { name: "courseId", label: "Course", type: "select", options: courses }, { name: "examDate", label: "Exam date", type: "date", required: false }, { name: "maxMarks", label: "Maximum marks", type: "number", min: 0.01 }]} />;
}
