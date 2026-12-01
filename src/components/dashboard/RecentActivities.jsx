import { Bell, Check, FileText, UserRoundPlus, Wallet } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { activities } from "../../utils/mockData.js";

const activityIcons = { user: UserRoundPlus, wallet: Wallet, check: Check, file: FileText, bell: Bell };

export default function RecentActivities() {
  const navigate = useNavigate();
  return (
    <section className="panel bottom-card activities-card">
      <div className="panel-heading"><div><h2>Recent Activities</h2><p>Latest updates from your institution</p></div><button className="subtle-link" onClick={() => navigate("/notifications")}>View all</button></div>
      <div className="activity-list">{activities.map((activity) => { const Icon = activityIcons[activity.icon]; return <article className="activity-row" key={activity.title}><span className={`activity-icon ${activity.color}`}><Icon size={16} /></span><span className="activity-copy"><strong>{activity.title}</strong><small>{activity.detail}</small></span><time>{activity.time}</time></article>; })}</div>
    </section>
  );
}
