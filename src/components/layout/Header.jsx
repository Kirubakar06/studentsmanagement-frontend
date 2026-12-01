import { ChevronRight, Home } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const labels = {
  dashboard: "Dashboard", students: "Students", new: "Add Student", edit: "Edit Student", teachers: "Teachers",
  courses: "Courses", attendance: "Attendance", fees: "Fees", exams: "Exams & Results", results: "Results",
  timetable: "Timetable", notifications: "Notifications", reports: "Reports & Analytics", settings: "Settings",
};

export default function Header({ title, description, actions }) {
  const location = useLocation();
  const pathParts = location.pathname.split("/").filter(Boolean);
  const currentLabel = title || labels[pathParts[pathParts.length - 1]] || "Dashboard";
  return (
    <div className="page-heading">
      <div>
        <div className="breadcrumbs"><Link to="/dashboard"><Home size={13} />Home</Link><ChevronRight size={13} /><span>{currentLabel}</span></div>
        <h1>{currentLabel}</h1>
        {description && <p>{description}</p>}
      </div>
      {actions && <div className="page-heading-actions">{actions}</div>}
    </div>
  );
}
