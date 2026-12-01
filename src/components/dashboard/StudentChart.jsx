import { useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { ChevronDown, MoreHorizontal } from "lucide-react";

const yearData = {
  "2025": [{ name: "Boys", value: 1522 }, { name: "Girls", value: 928 }],
  "2024": [{ name: "Boys", value: 1430 }, { name: "Girls", value: 870 }],
  "2023": [{ name: "Boys", value: 1320 }, { name: "Girls", value: 810 }],
};

function StudentTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  return <div className="chart-tooltip"><strong>{payload[0].name}</strong><span>{payload[0].value.toLocaleString()} students</span></div>;
}

export default function StudentChart() {
  const [year, setYear] = useState("2025");
  const data = yearData[year];
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const boysPercent = Math.round((data[0].value / total) * 100);
  const girlsPercent = 100 - boysPercent;
  return (
    <section className="panel analytics-card student-overview">
      <div className="panel-heading">
        <div><h2>Student Overview</h2></div>
        <div className="chart-controls"><label className="select-wrap"><select aria-label="Student overview year" value={year} onChange={(event) => setYear(event.target.value)}><option>2025</option><option>2024</option><option>2023</option></select><ChevronDown size={14} /></label><button className="icon-button" aria-label="Student overview options"><MoreHorizontal size={19} /></button></div>
      </div>
      <div className="student-chart-body">
        <div className="student-donut-wrap"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={data} dataKey="value" nameKey="name" innerRadius="72%" outerRadius="92%" paddingAngle={5} stroke="none">{data.map((entry) => <Cell key={entry.name} fill={entry.name === "Boys" ? "#5478e8" : "#ed82a7"} />)}</Pie><Tooltip content={<StudentTooltip />} /></PieChart></ResponsiveContainer><div className="donut-center"><strong>{total.toLocaleString()}</strong><span>Total students</span></div></div>
        <div className="student-legend">
          <div className="student-total"><span>Total Students</span><strong>{total.toLocaleString()}</strong></div>
          <div className="student-legend-row"><span><i className="chart-swatch boys-swatch" />Boys</span><strong>{data[0].value.toLocaleString()} <small>{boysPercent}%</small></strong></div>
          <div className="student-legend-row"><span><i className="chart-swatch girls-swatch" />Girls</span><strong>{data[1].value.toLocaleString()} <small>{girlsPercent}%</small></strong></div>
          <div className="gender-progress"><i style={{ width: `${boysPercent}%` }} /><i style={{ width: `${girlsPercent}%` }} /></div>
          <span className="chart-caption">Enrolled students · {year}</span>
        </div>
      </div>
    </section>
  );
}
