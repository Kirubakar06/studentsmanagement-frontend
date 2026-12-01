import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { RadialBar, RadialBarChart, ResponsiveContainer, Tooltip } from "recharts";
import Button from "../common/Button.jsx";

const feeByYear = {
  "2025": { collected: 1250000, pending: 350000 },
  "2024": { collected: 1150000, pending: 325000 },
  "2023": { collected: 980000, pending: 420000 },
};

function FeeTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  return <div className="chart-tooltip"><strong>Fees collected</strong><span>{payload[0].value}% of the annual target</span></div>;
}

export default function FeeChart() {
  const [year, setYear] = useState("2025");
  const [details, setDetails] = useState(false);
  const { collected, pending } = feeByYear[year];
  const percentage = Math.round((collected / (collected + pending)) * 100);
  const formatINR = (amount) => `₹${amount.toLocaleString("en-IN")}`;
  return (
    <section className="panel analytics-card fees-overview">
      <div className="panel-heading"><div><h2>Fee Collection Status</h2></div><label className="select-wrap"><select aria-label="Fee collection year" value={year} onChange={(event) => setYear(event.target.value)}><option>2025</option><option>2024</option><option>2023</option></select><ChevronDown size={14} /></label></div>
      <div className="fee-chart-wrap"><ResponsiveContainer width="100%" height="100%"><RadialBarChart data={[{ name: "Collected", value: percentage, fill: "#43b889" }]} startAngle={90} endAngle={-270} innerRadius="76%" outerRadius="100%"><RadialBar dataKey="value" cornerRadius={12} background={{ fill: "#f0eff7" }} /><Tooltip content={<FeeTooltip />} /></RadialBarChart></ResponsiveContainer><div className="fee-chart-center"><strong>{percentage}<span>%</span></strong><small>Collected</small></div></div>
      <div className="fee-summary"><div><span><i className="fee-dot collected-dot" />Collected</span><strong>{formatINR(collected)}</strong></div><div><span><i className="fee-dot pending-dot" />Pending</span><strong>{formatINR(pending)}</strong></div></div>
      <Button variant="outline" className="fee-details-button" onClick={() => setDetails(!details)}>{details ? "Hide details" : "View details"} <ArrowUpRight size={14} /></Button>
      {details && <div className="fee-extra"><span>Annual target <strong>{formatINR(collected + pending)}</strong></span><span>Collection progress <strong>{percentage}%</strong></span></div>}
    </section>
  );
}
