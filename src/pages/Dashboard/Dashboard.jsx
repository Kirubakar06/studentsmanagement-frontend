import { useEffect, useState } from "react";
import { CalendarDays, GraduationCap, IndianRupee, BookOpen, UsersRound } from "lucide-react";
import Loader from "../../components/common/Loader.jsx";
import AttendanceChart from "../../components/dashboard/AttendanceChart.jsx";
import FeeChart from "../../components/dashboard/FeeChart.jsx";
import QuickActions from "../../components/dashboard/QuickActions.jsx";
import RecentActivities from "../../components/dashboard/RecentActivities.jsx";
import StatCard from "../../components/dashboard/StatCard.jsx";
import StudentChart from "../../components/dashboard/StudentChart.jsx";
import TopPerformers from "../../components/dashboard/TopPerformers.jsx";
import { getDashboardSummary } from "../../utils/recordRepository.js";

const cards = [
  { title: "Total Students", growth: "+12.5%", icon: GraduationCap, tone: "kpi-blue", data: [{ value: 18 }, { value: 24 }, { value: 21 }, { value: 31 }, { value: 28 }, { value: 40 }, { value: 45 }] },
  { title: "Total Teachers", growth: "+8.2%", icon: UsersRound, tone: "kpi-green", data: [{ value: 20 }, { value: 22 }, { value: 19 }, { value: 29 }, { value: 27 }, { value: 35 }, { value: 38 }] },
  { title: "Total Courses", growth: "+4.3%", icon: BookOpen, tone: "kpi-orange", data: [{ value: 13 }, { value: 20 }, { value: 18 }, { value: 23 }, { value: 21 }, { value: 27 }, { value: 31 }] },
  { title: "Fees Collected", growth: "+15.7%", icon: IndianRupee, tone: "kpi-purple", data: [{ value: 16 }, { value: 19 }, { value: 28 }, { value: 24 }, { value: 34 }, { value: 36 }, { value: 47 }] },
];

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState(null);
  const [loadError, setLoadError] = useState("");
  const today = new Date();
  const dateLabel = today.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  const currentYear = today.getFullYear();
  useEffect(() => {
    let active = true;
    getDashboardSummary()
      .then((data) => { if (active) setSummary(data); })
      .catch((error) => { if (active) setLoadError(error.response?.data?.message || "Could not load dashboard totals from the server."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  if (loading) return <Loader />;
  const values = summary ? [
    Number(summary.students).toLocaleString("en-IN"),
    Number(summary.teachers).toLocaleString("en-IN"),
    Number(summary.courses).toLocaleString("en-IN"),
    `₹${Number(summary.feesCollected).toLocaleString("en-IN")}`,
  ] : ["—", "—", "—", "—"];

  return (
    <div className="dashboard-page">
      {loadError && <p className="form-error" role="alert">{loadError}</p>}
      <section className="welcome-banner">
        <div className="welcome-copy">
          <span className="welcome-wave" aria-hidden="true">👋</span>
          <div><h2>Welcome back, Admin!</h2><p>Here's what's happening in your institution today.</p></div>
        </div>
        <div className="welcome-art" aria-hidden="true"><img src="/images/campus-banner.png" alt="" /></div>
        <div className="welcome-date"><CalendarDays size={16} /><span>{dateLabel}</span></div>
      </section>

      <section className="kpi-grid" aria-label="Institution key statistics">{cards.map((card, index) => <StatCard key={card.title} {...card} value={values[index]} />)}</section>

      <section className="analytics-grid" aria-label="Institution analytics">
        <StudentChart />
        <AttendanceChart />
        <FeeChart />
      </section>

      <section className="bottom-grid" aria-label="Dashboard activity and actions">
        <RecentActivities />
        <TopPerformers />
        <QuickActions />
      </section>
      <footer className="dashboard-footer"><span>© {currentYear} EDUCARE. All rights reserved.</span><span>Empowering education, every day <i>♥</i></span></footer>
    </div>
  );
}
