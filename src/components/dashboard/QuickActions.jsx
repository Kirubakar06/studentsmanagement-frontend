import { ArrowRight, BellPlus, CalendarCheck, ChartNoAxesCombined, CircleDollarSign, GraduationCap, ListPlus } from "lucide-react";
import { useNavigate } from "react-router-dom";

const actions = [
  { label: "Add Student", icon: GraduationCap, tone: "action-lavender", to: "/students/new" },
  { label: "Mark Attendance", icon: CalendarCheck, tone: "action-blue", to: "/attendance/mark" },
  { label: "Add Fees", icon: CircleDollarSign, tone: "action-green", to: "/fees/add-payment" },
  { label: "Create Exam", icon: ListPlus, tone: "action-peach", to: "/exams/new" },
  { label: "Send Notice", icon: BellPlus, tone: "action-yellow", to: "/notifications/new" },
  { label: "View Reports", icon: ChartNoAxesCombined, tone: "action-pink", to: "/reports" },
];

export default function QuickActions() {
  const navigate = useNavigate();
  return (
    <section className="panel bottom-card quick-actions-card">
      <div className="panel-heading"><div><h2>Quick Actions</h2><p>Shortcuts for everyday tasks</p></div></div>
      <div className="quick-action-grid">{actions.map(({ label, icon: Icon, tone, to }) => <button className="action-tile" key={label} onClick={() => navigate(to)}><span className={`action-tile-icon ${tone}`}><Icon size={19} /></span><span>{label}</span><ArrowRight className="action-arrow" size={14} /></button>)}</div>
    </section>
  );
}
