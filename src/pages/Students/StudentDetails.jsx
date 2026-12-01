import { useEffect, useState } from "react";
import { ArrowLeft, Bus, CalendarDays, GraduationCap, Mail, Phone } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Loader from "../../components/common/Loader.jsx";
import Header from "../../components/layout/Header.jsx";
import { getModuleRecord } from "../../utils/recordRepository.js";

export default function StudentDetails() {
  const { studentId } = useParams();
  const [record, setRecord] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    getModuleRecord("Students", studentId)
      .then((item) => { if (active) setRecord(item); })
      .catch((requestError) => { if (active) setError(requestError.response?.data?.message || "Could not load this student."); });
    return () => { active = false; };
  }, [studentId]);
  if (error) return <p className="form-error" role="alert">{error}</p>;
  if (!record) return <Loader label="Loading student" />;
  const student = { ...record.student, recordId: record.id, id: `EDU-${String(record.id).padStart(4, "0")}` };
  const enrolled = student.enrolledOn ? new Date(`${student.enrolledOn}T00:00:00`).toLocaleDateString("en-IN") : "Not provided";
  const section = student.sectionName ? `Section ${student.sectionName}` : "No section assigned";
  const transport = ({ hostel: "Hostel", day_scholar: "Day Scholar", college_bus: "College Bus" })[student.transportMode] || "Not specified";
  return <div className="module-page"><Header title="Student Details" description="View student profile and academic information." actions={<><Link className="button button-outline" to="/students"><ArrowLeft size={15} />Back to students</Link><Link className="button button-primary" to={`/students/${student.recordId}/edit`}>Edit student</Link></>} /><section className="panel student-detail-card"><img src="https://i.pravatar.cc/96?img=47" alt={student.name} /><div><span className="eyebrow">STUDENT PROFILE · {student.id}</span><h2>{student.name}</h2><p>{student.course} · {student.departmentName} · {section}</p><div className="student-detail-meta"><span><Mail size={15} />{student.email || "Email not provided"}</span><span><Phone size={15} />{student.phone || "Phone not provided"}</span><span><CalendarDays size={15} />Enrolled {enrolled}</span><span><Bus size={15} />{transport}</span></div></div><span className="detail-score"><GraduationCap size={17} />{student.attendancePercentage == null ? "No attendance" : `${student.attendancePercentage}% attendance`}</span></section></div>;
}
