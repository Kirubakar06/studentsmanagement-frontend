import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Activity, Bell, BookOpen, CalendarDays, ChevronDown, ChevronRight, CircleDollarSign,
  ClipboardCheck, Crown, FileText, GraduationCap, LayoutDashboard, Settings, Users, X,
} from "lucide-react";

const items = [
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
  { label: "Students", to: "/students", icon: GraduationCap, children: [{ label: "Student list", to: "/students" }, { label: "Add student", to: "/students/new" }] },
  { label: "Teachers", to: "/teachers", icon: Users },
  { label: "Courses", to: "/courses", icon: BookOpen },
  { label: "Attendance", to: "/attendance", icon: ClipboardCheck },
  { label: "Fees", to: "/fees", icon: CircleDollarSign, children: [{ label: "Fee records", to: "/fees" }, { label: "Add fee", to: "/fees/new" }, { label: "Record payment", to: "/fees/add-payment" }] },
  { label: "Exams & Results", to: "/exams", icon: FileText, children: [{ label: "Exam schedules", to: "/exams" }, { label: "Results", to: "/results" }] },
  { label: "Timetable", to: "/timetable", icon: CalendarDays, children: [{ label: "Class timetable", to: "/timetable" }] },
  { label: "Notifications", to: "/notifications", icon: Bell, children: [{ label: "All notifications", to: "/notifications" }, { label: "Send notice", to: "/notifications/new" }], badge: "3" },
  { label: "Reports", to: "/reports", icon: Activity },
  { label: "Settings", to: "/settings", icon: Settings },
];

export default function Sidebar({ open, onClose }) {
  const [expandedItem, setExpandedItem] = useState("");

  return (
    <>
      {open && <button className="sidebar-backdrop" aria-label="Close navigation" onClick={onClose} />}
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand-row">
          <NavLink className="brand" to="/dashboard" onClick={onClose}>
            <span className="brand-symbol"><GraduationCap size={24} strokeWidth={2.2} /></span>
            <span className="brand-copy"><strong>EDUCARE</strong><small>Student Management<br />System</small></span>
          </NavLink>
          <button className="sidebar-close" aria-label="Close menu" onClick={onClose}><X size={19} /></button>
        </div>
        <nav className="side-navigation" aria-label="Primary navigation">
          {items.map(({ label, to, icon: Icon, badge, children }) => (
            <div className="nav-item-wrap" key={label}>
              <NavLink
                to={to}
                className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
                onClick={() => { onClose(); if (children) setExpandedItem((current) => current === label ? "" : label); }}
              >
                <Icon size={18} strokeWidth={1.9} /><span>{label}</span>
                {badge && <small className="nav-badge">{badge}</small>}
                {children && (expandedItem === label ? <ChevronDown className="nav-chevron" size={15} /> : <ChevronRight className="nav-chevron" size={15} />)}
              </NavLink>
              {children && expandedItem === label && <div className="nav-submenu">{children.map((child) => <NavLink key={child.to + child.label} to={child.to} onClick={onClose}>{child.label}</NavLink>)}</div>}
            </div>
          ))}
        </nav>
        <div className="premium-card">
          <span className="premium-spark"><Crown size={17} fill="currentColor" /></span>
          <span><strong>Premium Edition</strong><small>v2.0.0</small></span>
        </div>
      </aside>
    </>
  );
}
