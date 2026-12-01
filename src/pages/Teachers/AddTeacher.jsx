import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import EntityForm from "../../components/common/EntityForm.jsx";
import Header from "../../components/layout/Header.jsx";
import Loader from "../../components/common/Loader.jsx";
import { getDepartments } from "../../utils/recordRepository.js";

export default function AddTeacher() {
  const [departments, setDepartments] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getDepartments()
      .then((items) => {
        if (active) setDepartments(items.map(({ id, code, name }) => ({ value: String(id), label: `${code} · ${name}` })));
      })
      .catch((requestError) => {
        if (active) setError(requestError.response?.data?.message || "Could not load departments from the backend.");
      });
    return () => { active = false; };
  }, []);

  if (error) {
    return <div className="module-page"><Header title="Add Teacher" description="Create a faculty profile and assign their department." actions={<Link className="button button-outline" to="/teachers">Back to list</Link>} /><p className="form-error" role="alert">{error}</p></div>;
  }
  if (!departments) return <Loader label="Loading departments" />;
  if (departments.length === 0) {
    return <div className="module-page"><Header title="Add Teacher" description="Create a faculty profile and assign their department." actions={<Link className="button button-outline" to="/teachers">Back to list</Link>} /><p className="form-error" role="alert">No active departments were found in the backend.</p></div>;
  }

  return <EntityForm title="Add Teacher" description="Create a faculty profile and assign their department." backTo="/teachers" fields={[{ name: "name", label: "Full name" }, { name: "email", label: "Email address", type: "email", required: false }, { name: "phone", label: "Phone number", type: "tel", required: false }, { name: "departmentId", label: "Department", type: "select", options: departments, required: false }, { name: "designation", label: "Designation", required: false }]} />;
}
