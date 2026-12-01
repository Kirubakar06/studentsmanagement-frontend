import ModulePage from "../../components/common/ModulePage.jsx";

export default function CourseList() {
  return <ModulePage title="Courses" description="Browse programs and manage course enrollment." dataKey="Courses" actionLabel="Create Course" actionTo="/courses/new" columns={[{ key: "id", label: "Course ID" }, { key: "code", label: "Code" }, { key: "name", label: "Course" }, { key: "department", label: "Department" }, { key: "credits", label: "Credits" }, { key: "status", label: "Status" }]} />;
}
