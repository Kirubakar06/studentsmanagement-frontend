import { useCallback, useEffect, useState } from "react";
import { Clock3, Plus, Trash2 } from "lucide-react";
import Button from "../../components/common/Button.jsx";
import Header from "../../components/layout/Header.jsx";
import { getDepartments, getDepartmentSections, getTimetable, saveTimetableEntry, deleteTimetableEntry } from "../../utils/recordRepository.js";

const days = [
  { name: "Monday", value: 1 },
  { name: "Tuesday", value: 2 },
  { name: "Wednesday", value: 3 },
  { name: "Thursday", value: 4 },
  { name: "Friday", value: 5 },
  { name: "Saturday", value: 6 },
];
const tones = ["purple", "blue", "green", "peach", "yellow"];

function showTime(value) {
  return String(value || "").slice(0, 5);
}

export default function Timetable() {
  const [entries, setEntries] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [departmentId, setDepartmentId] = useState("");
  const [sections, setSections] = useState([]);
  const [selectedDay, setSelectedDay] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");

  const loadEntries = useCallback(async () => {
    try {
      const timetable = await getTimetable();
      setEntries(timetable);
      setError("");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not load the timetable from the backend.");
    }
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([getTimetable(), getDepartments()])
      .then(([timetable, departmentList]) => {
        if (!active) return;
        setEntries(timetable);
        setDepartments(departmentList);
        if (departmentList.length) setDepartmentId(String(departmentList[0].id));
      })
      .catch((requestError) => {
        if (active) setError(requestError.response?.data?.message || "Could not load timetable data from the backend.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!departmentId) {
      setSections([]);
      return undefined;
    }
    setSections([]);
    let active = true;
    getDepartmentSections(departmentId)
      .then((departmentSections) => {
        if (active) setSections(departmentSections);
      })
      .catch((requestError) => {
        if (active) setError(requestError.response?.data?.message || "Could not load sections for this department.");
      });
    return () => { active = false; };
  }, [departmentId]);

  async function submitEntry(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSaved("");
    try {
      const values = Object.fromEntries(new FormData(event.currentTarget).entries());
      await saveTimetableEntry(values);
      setSaved("Class added to the backend timetable.");
      setShowForm(false);
      await loadEntries();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not save this timetable entry.");
    } finally {
      setSaving(false);
    }
  }

  async function removeEntry(id) {
    setError("");
    setSaved("");
    try {
      await deleteTimetableEntry(id);
      setEntries((current) => current.filter((entry) => entry.id !== id));
      setSaved("Timetable entry deleted.");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not delete this timetable entry.");
    }
  }

  const dayEntries = entries.filter((entry) => Number(entry.dayOfWeek) === selectedDay);

  function toggleForm() {
    const opening = !showForm;
    setShowForm(opening);
    setError("");
    setSaved("");
  }

  return (
    <div className="module-page">
      <Header title="Timetable" description="Plan and manage class schedules stored in your institution backend." actions={<Button type="button" onClick={toggleForm}><Plus size={16} />{showForm ? "Cancel" : "Add class"}</Button>} />
      {error && <p className="form-error" role="alert">{error}</p>}
      {saved && <p className="form-success" role="status">{saved}</p>}
      {showForm && <form className="panel entity-form" onSubmit={submitEntry}>
        <div className="form-section-title"><span>01</span><div><h2>New timetable entry</h2><p>Choose an existing section and enter the class details.</p></div></div>
        <div className="form-grid">
          <label>Department<select value={departmentId} onChange={(event) => setDepartmentId(event.target.value)} required><option value="" disabled>Select department</option>{departments.map((department) => <option key={department.id} value={department.id}>{department.code} · {department.name}</option>)}</select></label>
          <label>Section<select key={departmentId} name="sectionId" required disabled={!sections.length} defaultValue=""><option value="" disabled>Select section</option>{sections.map((section) => <option key={section.id} value={section.id}>{section.name}</option>)}</select></label>
          <label>Staff name<input name="instructorName" maxLength={120} placeholder="Enter staff name..." /></label>
          <label>Subject<input name="subject" required maxLength={120} /></label>
          <label>Day<select name="dayOfWeek" required defaultValue={String(selectedDay)}>{days.map((day) => <option key={day.value} value={day.value}>{day.name}</option>)}</select></label>
          <label>Start time<input name="startTime" type="time" required /></label>
          <label>End time<input name="endTime" type="time" required /></label>
          <label>Room<input name="room" maxLength={80} /></label>
        </div>
        <div className="form-actions"><Button type="submit" disabled={saving || !sections.length}>{saving ? "Saving..." : "Save class"}</Button></div>
      </form>}
      <section className="panel timetable-panel">
        <div className="timetable-toolbar"><strong>Weekly class schedule</strong><span className="timetable-spacer" /><span>{entries.length} classes</span></div>
        <div className="day-tabs">{days.map((day) => <button type="button" key={day.value} className={selectedDay === day.value ? "selected" : ""} onClick={() => setSelectedDay(day.value)}>{day.name}</button>)}</div>
        {loading ? <p className="empty-table">Loading timetable...</p> : <div className="schedule-list">
          {dayEntries.map((entry, index) => <article className="schedule-row" key={entry.id}>
            <span className="schedule-time"><Clock3 size={15} />{showTime(entry.startTime)} – {showTime(entry.endTime)}</span>
            <span className={`schedule-color ${tones[index % tones.length]}`} />
            <span className="schedule-course"><strong>{entry.subject}</strong><small>{entry.departmentName} · {entry.sectionName}{entry.room ? ` · ${entry.room}` : ""} · Staff: {entry.instructorName || "Not assigned"}</small></span>
            <button type="button" className="icon-button" aria-label={`Delete ${entry.subject}`} onClick={() => removeEntry(entry.id)}><Trash2 size={16} /></button>
          </article>)}
          {!dayEntries.length && <p className="empty-table">No classes are scheduled for {days.find((day) => day.value === selectedDay)?.name}.</p>}
        </div>}
      </section>
    </div>
  );
}
