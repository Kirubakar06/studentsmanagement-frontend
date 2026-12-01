import ModulePage from "../../components/common/ModulePage.jsx";

export default function ExamList() {
  return <ModulePage title="Exams & Results" description="Schedule assessments, monitor exam progress, and publish results." dataKey="Exams" actionLabel="Create Exam" actionTo="/exams/new" columns={[{ key: "id", label: "Exam ID" }, { key: "name", label: "Assessment" }, { key: "course", label: "Course" }, { key: "date", label: "Date" }, { key: "maxMarks", label: "Maximum marks" }, { key: "status", label: "Status" }]} />;
}
