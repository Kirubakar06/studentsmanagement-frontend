import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout.jsx";
import Loader from "../components/common/Loader.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const AddExam = lazy(() => import("../pages/Exams/AddExam.jsx"));
const AddFee = lazy(() => import("../pages/Fees/AddFee.jsx"));
const ExamList = lazy(() => import("../pages/Exams/ExamList.jsx"));
const ForgotPassword = lazy(() => import("../pages/Auth/ForgotPassword.jsx"));
const Login = lazy(() => import("../pages/Auth/Login.jsx"));
const AttendanceList = lazy(() => import("../pages/Attendance/AttendanceList.jsx"));
const MarkAttendance = lazy(() => import("../pages/Attendance/MarkAttendance.jsx"));
const CourseList = lazy(() => import("../pages/Courses/CourseList.jsx"));
const AddCourse = lazy(() => import("../pages/Courses/AddCourse.jsx"));
const Dashboard = lazy(() => import("../pages/Dashboard/Dashboard.jsx"));
const AddPayment = lazy(() => import("../pages/Fees/AddPayment.jsx"));
const FeeList = lazy(() => import("../pages/Fees/FeeList.jsx"));
const Notifications = lazy(() => import("../pages/Notifications/Notifications.jsx"));
const Reports = lazy(() => import("../pages/Reports/Reports.jsx"));
const Results = lazy(() => import("../pages/Results/Results.jsx"));
const PublishResults = lazy(() => import("../pages/Results/PublishResults.jsx"));
const Settings = lazy(() => import("../pages/Settings/Settings.jsx"));
const AddStudent = lazy(() => import("../pages/Students/AddStudent.jsx"));
const EditStudent = lazy(() => import("../pages/Students/EditStudent.jsx"));
const StudentDetails = lazy(() => import("../pages/Students/StudentDetails.jsx"));
const StudentList = lazy(() => import("../pages/Students/StudentList.jsx"));
const TeacherList = lazy(() => import("../pages/Teachers/TeacherList.jsx"));
const AddTeacher = lazy(() => import("../pages/Teachers/AddTeacher.jsx"));
const Timetable = lazy(() => import("../pages/Timetable/Timetable.jsx"));
const ComposeNotice = lazy(() => import("../pages/Notifications/ComposeNotice.jsx"));

function ProtectedLayout() {
  const { user } = useAuth();
  return user ? <MainLayout /> : <Navigate to="/login" replace />;
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Loader label="Loading page" />}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route element={<ProtectedLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="students" element={<StudentList />} />
          <Route path="students/new" element={<AddStudent />} />
          <Route path="students/:studentId/edit" element={<EditStudent />} />
          <Route path="students/:studentId" element={<StudentDetails />} />
          <Route path="teachers" element={<TeacherList />} />
          <Route path="teachers/new" element={<AddTeacher />} />
          <Route path="courses" element={<CourseList />} />
          <Route path="courses/new" element={<AddCourse />} />
          <Route path="attendance" element={<AttendanceList />} />
          <Route path="attendance/mark" element={<MarkAttendance />} />
          <Route path="fees" element={<FeeList />} />
          <Route path="fees/new" element={<AddFee />} />
          <Route path="fees/add-payment" element={<AddPayment />} />
          <Route path="exams" element={<ExamList />} />
          <Route path="exams/new" element={<AddExam />} />
          <Route path="results" element={<Results />} />
          <Route path="results/publish" element={<PublishResults />} />
          <Route path="timetable" element={<Timetable />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="notifications/new" element={<ComposeNotice />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
