import ModulePage from "../../components/common/ModulePage.jsx";

export default function AttendanceList() {
  return <ModulePage title="Attendance" description="Monitor daily attendance across classes and academic programs." dataKey="Attendance" actionLabel="Mark Attendance" actionTo="/attendance/mark" columns={[{ key: "date", label: "Date" }, { key: "name", label: "Student" }, { key: "department", label: "Department" }, { key: "present", label: "Attendance" }, { key: "status", label: "Status" }]} />;
}
