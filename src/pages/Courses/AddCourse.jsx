import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import EntityForm from "../../components/common/EntityForm.jsx";
import Header from "../../components/layout/Header.jsx";
import Loader from "../../components/common/Loader.jsx";
import { getDepartments } from "../../utils/recordRepository.js";

export default function AddCourse() {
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

  if (error) return <div className="module-page"><Header title="Create Course" description="Add a course to your institution's academic catalog." actions={<Link className="button button-outline" to="/courses">Back to list</Link>} /><p className="form-error" role="alert">{error}</p></div>;
  if (!departments) return <Loader label="Loading departments" />;
  if (!departments.length) return <div className="module-page"><Header title="Create Course" description="Add a course to your institution's academic catalog." actions={<Link className="button button-outline" to="/courses">Back to list</Link>} /><p className="form-error" role="alert">No active departments were found in the backend.</p></div>;

  return <EntityForm title="Create Course" description="Add a course to your institution's academic catalog." backTo="/courses" fields={[{ name: "name", label: "Course name" }, { name: "code", label: "Course code" }, { name: "departmentId", label: "Department", type: "select", options: departments }, { name: "credits", label: "Credits", type: "number", min: 1, max: 30 }]} />;
}
