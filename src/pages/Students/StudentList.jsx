import ModulePage from "../../components/common/ModulePage.jsx";

export default function StudentList() {
  return <ModulePage title="Students" description="Manage student profiles, enrollment, and academic progress." dataKey="Students" actionLabel="Add Student" actionTo="/students/new" rowTo={(row) => `/students/${row.recordId}`} columns={[{ key: "id", label: "Student ID" }, { key: "name", label: "Student Name" }, { key: "department", label: "Department" }, { key: "section", label: "Section" }, { key: "course", label: "Program" }, { key: "transport", label: "Transport" }, { key: "grade", label: "Performance" }, { key: "status", label: "Status" }]} />;
}
