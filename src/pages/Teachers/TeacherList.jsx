import ModulePage from "../../components/common/ModulePage.jsx";

export default function TeacherList() {
  return <ModulePage title="Teachers" description="Manage faculty profiles, teaching assignments, and departments." dataKey="Teachers" actionLabel="Add Teacher" actionTo="/teachers/new" columns={[{ key: "id", label: "Teacher ID" }, { key: "name", label: "Teacher" }, { key: "designation", label: "Designation" }, { key: "department", label: "Department" }, { key: "email", label: "Email" }, { key: "phone", label: "Phone" }]} />;
}
