import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Plus, UsersRound } from "lucide-react";
import Button from "../../components/common/Button.jsx";
import Header from "../../components/layout/Header.jsx";
import Loader from "../../components/common/Loader.jsx";
import { getAttendanceRoster, getDepartments, saveAttendance } from "../../utils/recordRepository.js";

function localDateValue() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export default function MarkAttendance() {
  const [date, setDate] = useState(localDateValue);
  const [departments, setDepartments] = useState([]);
  const [departmentId, setDepartmentId] = useState("");
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");
  const selectedDepartment = departments.find((department) => String(department.id) === departmentId);

  useEffect(() => {
    let active = true;
    getDepartments()
      .then((items) => {
        if (!active) return;
        setDepartments(items);
        if (items.length) setDepartmentId(String(items[0].id));
        else {
          setError("No active departments were found.");
          setLoading(false);
        }
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError.response?.data?.message || "Could not load departments from the backend.");
          setLoading(false);
        }
      });
    return () => { active = false; };
  }, []);

  const loadRoster = useCallback(async () => {
    if (!departmentId) return;
    setLoading(true);
    setError("");
    setSaved("");
    try {
      const roster = await getAttendanceRoster(date, departmentId);
      setStudents(roster.map((student) => ({
        ...student,
        status: student.status || "",
        remarks: student.remarks || "",
      })));
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not load the student attendance roster.");
    } finally {
      setLoading(false);
    }
  }, [date, departmentId]);

  useEffect(() => {
    loadRoster();
  }, [loadRoster]);

  function updateStudent(studentId, field, value) {
    setStudents((current) => current.map((student) => student.studentId === studentId ? { ...student, [field]: value } : student));
  }

  async function submitAttendance(event) {
    event.preventDefault();
    setError("");
    setSaved("");
    if (!students.length) {
      setError("There are no active students to mark attendance for.");
      return;
    }
    if (students.length > 1000) {
      setError("This department has more than 1,000 students. Ask the administrator to split attendance into smaller groups.");
      return;
    }
    if (students.some((student) => !student.status)) {
      setError("Choose an attendance status for every listed student.");
      return;
    }

    setSaving(true);
    try {
      const records = students.map(({ studentId, status, remarks }) => ({ studentId, status, remarks }));
      const result = await saveAttendance(date, records);
      setSaved(`Attendance saved for ${result.count} students.`);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not save attendance to the backend.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="module-page">
      <Header title="Mark Attendance" description="Record attendance for the active students in your institution." actions={<><Link className="button button-primary" to={`/students/new${departmentId ? `?departmentId=${departmentId}` : ""}`}><Plus size={15} />Add Student</Link><Link className="button button-outline" to="/attendance"><ArrowLeft size={15} />Back to attendance</Link></>} />
      <section className="panel data-panel">
        <div className="data-toolbar">
          <div><strong>Student attendance</strong><span>{students.length} students</span></div>
          <label className="field-date">Department<select value={departmentId} onChange={(event) => setDepartmentId(event.target.value)}><option value="" disabled>Select department</option>{departments.map((department) => <option key={department.id} value={department.id}>{department.code} · {department.name}</option>)}</select></label>
          <label className="field-date">Attendance date<input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label>
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
        {saved && <p className="form-success" role="status">{saved}</p>}
        {loading ? <Loader label="Loading students" /> : (
          <form onSubmit={submitAttendance}>
            <div className="table-scroll">
              <table className="data-table attendance-roster">
                <thead><tr><th>Student</th><th>Admission no.</th><th>Department</th><th>Status</th><th>Remarks</th></tr></thead>
                <tbody>
                  {students.map((student) => (
                    <tr key={student.studentId}>
                      <td>{student.name}</td>
                      <td>{student.admissionNo}</td>
                      <td>{student.departmentName}</td>
                      <td><select aria-label={`Attendance status for ${student.name}`} value={student.status} onChange={(event) => updateStudent(student.studentId, "status", event.target.value)} required><option value="">Choose status</option><option value="present">Present</option><option value="absent">Absent</option><option value="late">Late</option><option value="excused">Excused</option></select></td>
                      <td><input aria-label={`Remarks for ${student.name}`} value={student.remarks} maxLength={500} onChange={(event) => updateStudent(student.studentId, "remarks", event.target.value)} /></td>
                    </tr>
                  ))}
                  {!students.length && <tr><td colSpan="5"><div className="attendance-empty-state"><span><UsersRound size={23} /></span><strong>No active students in this department</strong><p>{selectedDepartment ? `${selectedDepartment.name} has no active students to mark for this date.` : "Choose a department with active students, or add a student first."}</p><div><Link className="button button-primary" to={`/students/new${departmentId ? `?departmentId=${departmentId}` : ""}`}><Plus size={15} />Add Student</Link><Link className="button button-outline" to="/students">View students</Link></div></div></td></tr>}
                </tbody>
              </table>
            </div>
            <div className="form-actions"><Button type="submit" disabled={saving || loading || !students.length}>{saving ? "Saving attendance..." : "Save attendance"}</Button></div>
          </form>
        )}
      </section>
    </div>
  );
}
