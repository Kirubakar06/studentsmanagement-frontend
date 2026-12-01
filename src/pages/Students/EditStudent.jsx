import { useParams } from "react-router-dom";
import StudentForm from "./StudentForm.jsx";

export default function EditStudent() {
  const { studentId } = useParams();
  return <StudentForm recordId={studentId} />;
}
