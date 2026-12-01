import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { ArrowUpRight } from "lucide-react";

export default function StatCard({ title, value, growth, icon: Icon, tone, data }) {
  const gradientId = `spark-${title.toLowerCase().replace(/[^a-z]+/g, "-")}`;
  return (
    <article className="kpi-card">
      <div className="kpi-main">
        <span className={`kpi-icon ${tone}`}><Icon size={27} strokeWidth={1.9} /></span>
        <div className="kpi-information">
          <p className="kpi-title">{title}</p>
          <strong className="kpi-value">{value}</strong>
          <span className="growth-pill"><ArrowUpRight size={13} />{growth}</span>
        </div>
      </div>
      <div className="kpi-chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={data}><defs><linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="currentColor" stopOpacity={0.22} /><stop offset="100%" stopColor="currentColor" stopOpacity={0} /></linearGradient></defs><Area type="monotone" dataKey="value" stroke="currentColor" strokeWidth={2} fill={`url(#${gradientId})`} dot={false} /></AreaChart></ResponsiveContainer></div>
    </article>
  );
}
