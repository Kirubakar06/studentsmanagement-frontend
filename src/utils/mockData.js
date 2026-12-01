export const students = [
  { id: "EDU-1024", name: "Meena Kumari", course: "B.Tech Computer Science", score: "98.5%", status: "Active", avatar: "https://i.pravatar.cc/80?img=47" },
  { id: "EDU-1025", name: "Arun Prakash", course: "B.Sc Mathematics", score: "97.8%", status: "Active", avatar: "https://i.pravatar.cc/80?img=12" },
  { id: "EDU-1026", name: "Divya Suresh", course: "B.Com Accounting", score: "96.7%", status: "Active", avatar: "https://i.pravatar.cc/80?img=44" },
  { id: "EDU-1027", name: "Priya Sharma", course: "B.Tech Computer Science", score: "94.2%", status: "Active", avatar: "https://i.pravatar.cc/80?img=45" },
];

export const activities = [
  { icon: "user", color: "lavender", title: "New student added", detail: "Priya Sharma · B.Tech CSE", time: "10 minutes ago" },
  { icon: "wallet", color: "mint", title: "Fees payment received", detail: "₹5,000 paid by Arjun Kumar", time: "32 minutes ago" },
  { icon: "check", color: "blue", title: "Attendance marked", detail: "B.Tech CSE · Semester 4", time: "1 hour ago" },
  { icon: "file", color: "peach", title: "Exam results updated", detail: "Semester 4 results published", time: "2 hours ago" },
  { icon: "bell", color: "yellow", title: "New notification sent", detail: "Exam Schedule · All students", time: "3 hours ago" },
];

export const attendanceByMonth = {
  "Last 6 Months": [
    { month: "Jan", attendance: 88 }, { month: "Feb", attendance: 91 },
    { month: "Mar", attendance: 86 }, { month: "Apr", attendance: 94 },
    { month: "May", attendance: 90 }, { month: "Jun", attendance: 96 },
  ],
  "This Year": [
    { month: "Jan", attendance: 88 }, { month: "Feb", attendance: 91 },
    { month: "Mar", attendance: 86 }, { month: "Apr", attendance: 94 },
    { month: "May", attendance: 90 }, { month: "Jun", attendance: 96 },
    { month: "Jul", attendance: 92 }, { month: "Aug", attendance: 95 },
    { month: "Sep", attendance: 89 }, { month: "Oct", attendance: 94 },
    { month: "Nov", attendance: 96 }, { month: "Dec", attendance: 97 },
  ],
};

export const moduleRows = {
  Students: students.map(({ id, name, course, score, status }) => ({ id, name, course, grade: score, status })),
  Teachers: [
    { id: "TCH-001", name: "Dr. Kavitha Raman", department: "Computer Science", courses: 4, status: "Active" },
    { id: "TCH-002", name: "Prof. Rajesh Kumar", department: "Mathematics", courses: 3, status: "Active" },
    { id: "TCH-003", name: "Dr. Ananya Iyer", department: "Commerce", courses: 2, status: "Active" },
  ],
  Courses: [
    { id: "CRS-101", name: "Computer Science", department: "Engineering", students: 420, status: "Active" },
    { id: "CRS-102", name: "Business Administration", department: "Business", students: 280, status: "Active" },
    { id: "CRS-103", name: "Applied Mathematics", department: "Science", students: 190, status: "Active" },
  ],
  Attendance: [
    { date: "Today", name: "B.Tech CSE · Semester 4", present: "92 / 96", status: "Recorded" },
    { date: "Today", name: "B.Sc Mathematics · Semester 2", present: "48 / 52", status: "Recorded" },
    { date: "Today", name: "B.Com Accounting · Semester 6", present: "39 / 42", status: "Pending" },
  ],
  Fees: [
    { id: "PAY-0024", name: "Arjun Kumar", course: "B.Tech CSE", amount: "₹5,000", status: "Paid" },
    { id: "PAY-0023", name: "Nila Devi", course: "B.Com Accounting", amount: "₹12,500", status: "Pending" },
    { id: "PAY-0022", name: "Ravi Shankar", course: "B.Sc Mathematics", amount: "₹8,000", status: "Paid" },
  ],
  Exams: [
    { id: "EX-2025-04", name: "Semester 4 Mid-term", course: "All departments", date: "Jun 24, 2025", status: "Upcoming" },
    { id: "EX-2025-03", name: "Practical Assessment", course: "B.Tech CSE", date: "Jun 28, 2025", status: "Upcoming" },
  ],
  Results: [
    { id: "RES-004", name: "Semester 4 Results", course: "B.Tech CSE", date: "Jun 16, 2025", status: "Published" },
    { id: "RES-003", name: "Semester 2 Results", course: "B.Sc Mathematics", date: "Jun 12, 2025", status: "Published" },
  ],
  Notifications: [
    { id: "NTF-001", name: "Exam Schedule — Semester 4", course: "All students", date: "Today, 9:30 AM", status: "Sent" },
    { id: "NTF-002", name: "Fee payment reminder", course: "Year 2 students", date: "Yesterday", status: "Sent" },
  ],
};

export const searchItems = [
  { label: "Dashboard", to: "/dashboard", type: "Page" },
  { label: "Student List", to: "/students", type: "Page" },
  { label: "Add Student", to: "/students/new", type: "Action" },
  { label: "Teacher Management", to: "/teachers", type: "Page" },
  { label: "Course Management", to: "/courses", type: "Page" },
  { label: "Attendance Management", to: "/attendance", type: "Page" },
  { label: "Fees Management", to: "/fees", type: "Page" },
  { label: "Exam Management", to: "/exams", type: "Page" },
  { label: "Reports", to: "/reports", type: "Page" },
];
