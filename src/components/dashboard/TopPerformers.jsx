import { ArrowUpRight, Medal } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { students } from "../../utils/mockData.js";

export default function TopPerformers() {
  const navigate = useNavigate();
  return (
    <section className="panel bottom-card performers-card">
      <div className="panel-heading"><div><h2>Top Performers</h2><p>Leading students this semester</p></div><button className="subtle-link" onClick={() => navigate("/students")}>View all</button></div>
      <div className="performer-list">{students.slice(0, 3).map((student, index) => <article className="performer-row" key={student.id}><span className={`rank-badge rank-${index + 1}`}>{index === 0 ? <Medal size={15} /> : `0${index + 1}`}</span><img src={student.avatar} alt="" /><span className="performer-details"><strong>{student.name}</strong><small>{student.course.split(" · ")[0]}</small></span><span className="performer-score"><strong>{student.score}</strong><span className="score-progress"><i style={{ width: student.score }} /></span></span><ArrowUpRight className="performer-trend" size={14} /></article>)}</div>
    </section>
  );
}
