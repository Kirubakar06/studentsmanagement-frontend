import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import EntityForm from "../../components/common/EntityForm.jsx";
import Header from "../../components/layout/Header.jsx";
import Loader from "../../components/common/Loader.jsx";
import { getStudents } from "../../utils/recordRepository.js";

export default function AddFee() {
  const [students, setStudents] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getStudents()
      .then((items) => {
        if (active) setStudents(items.map(({ id, name, admissionNo }) => ({ value: String(id), label: `${name} · ${admissionNo}` })));
      })
      .catch((requestError) => {
        if (active) setError(requestError.response?.data?.message || "Could not load students from the backend.");
      });
    return () => { active = false; };
  }, []);

  if (error) return <div className="module-page"><Header title="Add Fee" description="Create a fee record for a student." actions={<Link className="button button-outline" to="/fees">Back to list</Link>} /><p className="form-error" role="alert">{error}</p></div>;
  if (!students) return <Loader label="Loading students" />;
  if (!students.length) return <div className="module-page"><Header title="Add Fee" description="Create a fee record for a student." actions={<Link className="button button-outline" to="/fees">Back to list</Link>} /><p className="form-error" role="alert">No students are available for fee assignment.</p></div>;

  return <EntityForm title="Add Fee" description="Create a fee record for a student." backTo="/fees" fields={[{ name: "studentId", label: "Student", type: "select", options: students }, { name: "title", label: "Fee title" }, { name: "amount", label: "Total amount (₹)", type: "number", min: 0.01 }, { name: "dueDate", label: "Due date", type: "date", required: false }]} />;
}
