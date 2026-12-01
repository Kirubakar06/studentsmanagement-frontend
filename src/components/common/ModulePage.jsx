import { useEffect, useMemo, useState } from "react";
import { Download, Plus, Search } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "./Button.jsx";
import Header from "../layout/Header.jsx";
import { getModuleRows } from "../../utils/recordRepository.js";
import { downloadCsv } from "../../utils/exportCsv.js";

export default function ModulePage({ title, description, dataKey, actionLabel, actionTo, secondaryActionLabel, secondaryActionTo, columns, children, rowTo }) {
  const [query, setQuery] = useState("");
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadError("");
    getModuleRows(dataKey)
      .then((records) => { if (active) setRows(records); })
      .catch((error) => { if (active) setLoadError(error.response?.data?.message || "Could not load records from the server."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [dataKey]);
  const visibleRows = useMemo(() => rows.filter((row) => Object.values(row).some((value) => String(value).toLowerCase().includes(query.toLowerCase()))), [rows, query]);
  const tableColumns = columns || Object.keys(rows[0] || {}).map((key) => ({ key, label: key.replace(/([A-Z])/g, " $1") }));

  return (
    <div className="module-page">
      <Header title={title} description={description} actions={<>{secondaryActionLabel && <Link className="button button-outline" to={secondaryActionTo || "#"}>{secondaryActionLabel}</Link>}{actionLabel && <Link className="button button-primary" to={actionTo || "#"}><Plus size={16} />{actionLabel}</Link>}<Button variant="outline" onClick={() => downloadCsv(visibleRows, title)}><Download size={15} />Export</Button></>} />
      {children}
      <section className="panel data-panel">
        <div className="data-toolbar"><div><strong>{title} Directory</strong><span>{visibleRows.length} records</span></div><label className="table-search"><Search size={16} /><input placeholder={`Search ${title.toLowerCase()}...`} value={query} onChange={(event) => setQuery(event.target.value)} /></label></div>
        <div className="table-scroll"><table className="data-table"><thead><tr>{tableColumns.map((column) => <th key={column.key}>{column.label}</th>)}</tr></thead><tbody>
          {visibleRows.map((row) => <tr key={row.id || row.name}>{tableColumns.map((column) => <td key={column.key}>{column.key === "status" ? <span className={`status-pill status-${String(row[column.key]).toLowerCase().replace(/\s+/g, "-")}`}>{row[column.key]}</span> : column.key === "name" && rowTo ? <Link className="table-name-link" to={rowTo(row)}>{row[column.key]}</Link> : row[column.key]}</td>)}</tr>)}
          {loading && <tr><td className="empty-table" colSpan={tableColumns.length}>Loading records...</td></tr>}
          {!loading && loadError && <tr><td className="empty-table form-error" role="alert" colSpan={tableColumns.length}>{loadError}</td></tr>}
          {!loading && !loadError && !visibleRows.length && <tr><td className="empty-table" colSpan={tableColumns.length}>{query ? "No records found. Try a different search." : "No records yet. Add one to get started."}</td></tr>}
        </tbody></table></div>
      </section>
    </div>
  );
}
