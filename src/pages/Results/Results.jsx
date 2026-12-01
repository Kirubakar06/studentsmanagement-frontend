import ModulePage from "../../components/common/ModulePage.jsx";

export default function Results() {
  return <ModulePage title="Results" description="Published academic results and assessments." dataKey="Results" actionLabel="Publish Results" actionTo="/results/publish" columns={[{ key: "id", label: "Result ID" }, { key: "student", label: "Student" }, { key: "name", label: "Assessment" }, { key: "course", label: "Course" }, { key: "marks", label: "Marks" }, { key: "grade", label: "Grade" }, { key: "status", label: "Status" }]} />;
}
