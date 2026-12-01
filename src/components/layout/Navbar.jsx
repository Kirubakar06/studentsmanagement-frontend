import { useState } from "react";
import { Bell, ChevronDown, LogOut, Menu, Settings, UserRound } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import SearchBar from "../common/SearchBar.jsx";

const notificationItems = [
  { title: "Exam schedule published", detail: "Semester 4 · 12 minutes ago", color: "purple" },
  { title: "Fee payment received", detail: "Arjun Kumar · 45 minutes ago", color: "green" },
  { title: "New student enrollment", detail: "Priya Sharma · 2 hours ago", color: "blue" },
];

function Popover({ children, className = "" }) {
  return <div className={`header-popover ${className}`} role="dialog">{children}</div>;
}

export default function Navbar({ onMenuClick }) {
  const [openMenu, setOpenMenu] = useState("");
  const [unreadCount, setUnreadCount] = useState(3);
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const toggle = (menu) => setOpenMenu((current) => current === menu ? "" : menu);

  return (
    <header className="topbar">
      <div className="topbar-left"><button className="mobile-menu icon-button" aria-label="Open menu" onClick={onMenuClick}><Menu size={21} /></button><SearchBar /></div>
      <div className="topbar-actions">
        <div className="popover-anchor">
          <button className={`notification-trigger icon-button ${openMenu === "notifications" ? "selected" : ""}`} aria-label="Notifications" aria-expanded={openMenu === "notifications"} onClick={() => toggle("notifications")}><Bell size={19} />{unreadCount > 0 && <i>{unreadCount}</i>}</button>
          {openMenu === "notifications" && <Popover className="notification-popover"><div className="popover-heading"><span><strong>Notifications</strong><small>{unreadCount ? `You have ${unreadCount} unread updates` : "You're all caught up"}</small></span><Link to="/notifications" onClick={() => setOpenMenu("")}>View all</Link></div>{notificationItems.map((item) => <div className="notification-item" key={item.title}><i className={`notification-dot ${item.color}`} /><span><strong>{item.title}</strong><small>{item.detail}</small></span></div>)}{unreadCount > 0 && <button className="popover-footer" onClick={() => setUnreadCount(0)}>Mark all as read</button>}</Popover>}
        </div>
        <span className="topbar-separator" />
        <div className="popover-anchor profile-anchor">
          <button className="profile-trigger" aria-expanded={openMenu === "profile"} onClick={() => toggle("profile")}><img src="https://i.pravatar.cc/96?img=32" alt={user?.name || "Admin"} /><span><strong>{user?.name || "Admin"}</strong><small>{user?.role === "admin" ? "Super Admin" : "User"}</small></span><ChevronDown size={15} /></button>
          {openMenu === "profile" && <Popover className="profile-popover"><div className="profile-popover-user"><img src="https://i.pravatar.cc/96?img=32" alt="" /><span><strong>{user?.name || "Admin"}</strong><small>{user?.email}</small></span></div><Link to="/settings" onClick={() => setOpenMenu("")}><UserRound size={16} />My profile</Link><Link to="/settings" onClick={() => setOpenMenu("")}><Settings size={16} />Account settings</Link><button onClick={() => { signOut(); setOpenMenu(""); navigate("/login", { replace: true }); }}><LogOut size={16} />Sign out</button></Popover>}
        </div>
      </div>
    </header>
  );
}
