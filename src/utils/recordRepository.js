import { apiRequest } from "../services/api.js";

const dateInputValue = (value) => value ? String(value).slice(0, 10) : "";

function localDateValue() {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function formatCurrency(value) {
  return `₹${Number(value || 0).toLocaleString("en-IN")}`;
}

function formatStatus(value) {
  return value ? value.charAt(0).toUpperCase() + value.slice(1) : "—";
}

export async function getStudents() {
  const response = await apiRequest("/students");
  return response.data;
}

export async function getCourses() {
  const response = await apiRequest("/courses");
  return response.data;
}

export async function getExams() {
  const response = await apiRequest("/exams");
  return response.data;
}

export async function getFees() {
  const response = await apiRequest("/fees");
  return response.data;
}

export async function getModuleRows(moduleName) {
  if (moduleName === "Students") {
    const students = await getStudents();
    return students.map((student) => ({
      id: `EDU-${String(student.id).padStart(4, "0")}`,
      recordId: student.id,
      name: student.name,
      department: student.departmentName || "—",
      section: student.sectionName || "—",
      course: student.course,
      transport: ({ hostel: "Hostel", day_scholar: "Day Scholar", college_bus: "College Bus" })[student.transportMode] || "—",
      grade: "—",
      status: formatStatus(student.status),
    }));
  }

  if (moduleName === "Teachers") {
    const response = await apiRequest("/teachers");
    return response.data.map((teacher) => ({
      id: `TCH-${teacher.id}`,
      recordId: teacher.id,
      name: teacher.name,
      designation: teacher.designation || "—",
      department: teacher.departmentName || "—",
      email: teacher.email || "—",
      phone: teacher.phone || "—",
      status: "Active",
    }));
  }

  if (moduleName === "Courses") {
    const courses = await getCourses();
    return courses.map((course) => ({
      id: `CRS-${course.id}`,
      recordId: course.id,
      code: course.code,
      name: course.name,
      department: course.departmentName,
      credits: course.credits,
      status: "Active",
    }));
  }

  if (moduleName === "Attendance") {
    const response = await apiRequest(`/attendance?date=${localDateValue()}`);
    return response.data
      .filter((record) => record.attendanceId)
      .map((record) => ({
        id: `ATT-${record.attendanceId}`,
        recordId: record.attendanceId,
        date: dateInputValue(record.attendanceDate),
        name: record.name,
        department: record.departmentName,
        present: formatStatus(record.status),
        status: "Recorded",
      }));
  }

  if (moduleName === "Fees") {
    const fees = await getFees();
    return fees.map((fee) => ({
      id: `FEE-${fee.id}`,
      recordId: fee.id,
      name: fee.studentName,
      title: fee.title,
      amount: formatCurrency(fee.amount),
      amountPaid: formatCurrency(fee.amountPaid),
      dueDate: dateInputValue(fee.dueDate) || "—",
      status: formatStatus(fee.status),
    }));
  }

  if (moduleName === "Exams") {
    const exams = await getExams();
    return exams.map((exam) => ({
      id: `EX-${exam.id}`,
      recordId: exam.id,
      name: exam.name,
      course: exam.courseCode ? `${exam.courseCode} · ${exam.courseName}` : exam.courseName,
      date: dateInputValue(exam.examDate) || "—",
      maxMarks: exam.maxMarks,
      status: "Scheduled",
    }));
  }

  if (moduleName === "Results") {
    const response = await apiRequest("/results");
    return response.data.map((result) => ({
      id: `RES-${result.id}`,
      recordId: result.id,
      name: result.examName,
      student: result.studentName,
      course: result.courseCode,
      marks: result.marks,
      grade: result.grade || "—",
      date: "—",
      status: "Published",
    }));
  }

  if (moduleName === "Notifications") {
    const response = await apiRequest("/notifications");
    return response.data.map((notification) => ({
      id: `NTF-${notification.id}`,
      recordId: notification.id,
      name: notification.title,
      message: notification.message,
      date: notification.createdAt ? new Date(notification.createdAt).toLocaleDateString() : "—",
      status: notification.isRead ? "Read" : "Unread",
    }));
  }

  throw new Error(`No API record type is configured for ${moduleName}.`);
}

export async function getModuleRecord(moduleName, id) {
  if (moduleName !== "Students") {
    throw new Error(`Editing is not configured for ${moduleName}.`);
  }
  const response = await apiRequest(`/students/${id}`);
  const student = response.data;
  return {
    id: student.id,
    values: {
      name: student.name,
      admissionNo: student.admissionNo,
      departmentId: String(student.departmentId),
      sectionId: student.sectionId ? String(student.sectionId) : "",
      course: student.course,
      age: student.age,
      dateOfBirth: dateInputValue(student.dateOfBirth),
      transportMode: student.transportMode || "",
      email: student.email || "",
      phone: student.phone || "",
      address: student.address || "",
      enrolledOn: dateInputValue(student.enrolledOn),
    },
    student,
  };
}

export async function getDashboardSummary() {
  const [studentsResponse, teachersResponse, courses, feesResponse] = await Promise.all([
    apiRequest("/students?status=active"),
    apiRequest("/teachers"),
    getCourses(),
    apiRequest("/fees"),
  ]);
  return {
    students: studentsResponse.data.length,
    teachers: teachersResponse.data.length,
    courses: courses.length,
    feesCollected: feesResponse.data.reduce((total, fee) => total + Number(fee.amountPaid || 0), 0),
  };
}

export async function getDepartments() {
  const response = await apiRequest("/departments");
  return response.data;
}

export async function getDepartmentSections(departmentId) {
  const response = await apiRequest(`/departments/${departmentId}/sections`);
  return response.data;
}

export async function getAttendanceRoster(date, departmentId) {
  const query = new URLSearchParams({ date });
  if (departmentId) query.set("departmentId", departmentId);
  const response = await apiRequest(`/attendance?${query.toString()}`);
  return response.data;
}

export function saveAttendance(date, records) {
  return apiRequest("/attendance", {
    method: "POST",
    data: { date, records },
  });
}

export async function getTimetable() {
  const response = await apiRequest("/timetable");
  return response.data;
}

export function saveTimetableEntry(values) {
  return apiRequest("/timetable", {
    method: "POST",
    data: {
      ...values,
      sectionId: Number(values.sectionId),
      dayOfWeek: Number(values.dayOfWeek),
      instructorId: values.instructorId ? Number(values.instructorId) : null,
      instructorName: values.instructorName?.trim() || null,
    },
  });
}

export function deleteTimetableEntry(id) {
  return apiRequest(`/timetable/${id}`, { method: "DELETE" });
}

export async function getSettings() {
  const response = await apiRequest("/settings");
  return response.data;
}

export function saveSettings(values) {
  return apiRequest("/settings", {
    method: "PUT",
    data: values,
  });
}

export function saveFeePayment(feeId, amountPaid) {
  return apiRequest(`/fees/${feeId}`, {
    method: "PATCH",
    data: { amountPaid: Number(amountPaid) },
  });
}

export function saveModuleRecord(path, values, recordId) {
  if (path === "/students") {
    const student = {
      ...values,
      departmentId: Number(values.departmentId),
    };
    if (values.age) student.age = Number(values.age);
    else delete student.age;
    if (!values.dateOfBirth) delete student.dateOfBirth;
    return apiRequest(`/students${recordId ? `/${recordId}` : ""}`, {
      method: recordId ? "PUT" : "POST",
      data: student,
    });
  }

  if (path === "/teachers") {
    const teacher = { ...values };
    if (teacher.departmentId) teacher.departmentId = Number(teacher.departmentId);
    else delete teacher.departmentId;
    delete teacher.joiningDate;
    return apiRequest("/teachers", { method: "POST", data: teacher });
  }

  if (path === "/courses") {
    return apiRequest("/courses", {
      method: "POST",
      data: {
        ...values,
        departmentId: Number(values.departmentId),
        credits: Number(values.credits),
      },
    });
  }

  if (path === "/fees") {
    return apiRequest("/fees", {
      method: "POST",
      data: {
        ...values,
        studentId: Number(values.studentId),
        amount: Number(values.amount),
        dueDate: values.dueDate || null,
      },
    });
  }

  if (path === "/exams") {
    return apiRequest("/exams", {
      method: "POST",
      data: {
        ...values,
        courseId: Number(values.courseId),
        maxMarks: Number(values.maxMarks),
        examDate: values.examDate || null,
      },
    });
  }

  if (path === "/results") {
    return apiRequest(`/results/${Number(values.examId)}/${Number(values.studentId)}`, {
      method: "PUT",
      data: {
        marks: Number(values.marks),
        grade: values.grade || null,
      },
    });
  }

  if (path === "/notifications") {
    return apiRequest("/notifications", {
      method: "POST",
      data: { title: values.title, message: values.message },
    });
  }

  throw new Error(`No API record type is configured for ${path}.`);
}
