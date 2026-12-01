import { useState } from "react";
import { ChevronDown, MoreHorizontal } from "lucide-react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { attendanceByMonth } from "../../utils/mockData.js";

function AttendanceTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return <div className="chart-tooltip"><strong>{label}</strong><span>{payload[0].value}% average attendance</span></div>;
}

export default function AttendanceChart() {
  const [period, setPeriod] = useState("Last 6 Months");
  return (
    <section className="panel analytics-card attendance-trend">
      <div className="panel-heading">
        <div><h2>Attendance Trend</h2></div>
        <div className="chart-controls"><label className="select-wrap"><select aria-label="Attendance period" value={period} onChange={(event) => setPeriod(event.target.value)}><option>Last 6 Months</option><option>This Year</option></select><ChevronDown size={14} /></label><button className="icon-button" aria-label="Attendance chart options"><MoreHorizontal size={19} /></button></div>
      </div>
      <div className="chart-callout"><span className="live-dot" />Average attendance <strong>92.8%</strong><span className="positive-change">↑ 3.2%</span></div>
      <div className="line-chart"><ResponsiveContainer width="100%" height="100%"><LineChart data={attendanceByMonth[period]} margin={{ top: 10, right: 7, left: -20, bottom: 0 }}><CartesianGrid stroke="#eef0f6" strokeDasharray="4 5" vertical={false} /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#999bad", fontSize: 10 }} dy={9} /><YAxis domain={[60, 100]} ticks={[60, 70, 80, 90, 100]} unit="%" axisLine={false} tickLine={false} tick={{ fill: "#999bad", fontSize: 9 }} /><Tooltip content={<AttendanceTooltip />} cursor={{ stroke: "#d8d5f7", strokeDasharray: "4 4" }} /><Line type="monotone" dataKey="attendance" stroke="#6672ed" strokeWidth={3} activeDot={{ r: 6, fill: "#6672ed", stroke: "#fff", strokeWidth: 3 }} dot={{ r: 3, fill: "#fff", stroke: "#6672ed", strokeWidth: 2 }} /></LineChart></ResponsiveContainer></div>
    </section>
  );
}
