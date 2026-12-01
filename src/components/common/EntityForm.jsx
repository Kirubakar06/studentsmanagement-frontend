import { useState } from "react";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../layout/Header.jsx";
import Button from "./Button.jsx";
import { saveModuleRecord } from "../../utils/recordRepository.js";

export default function EntityForm({ title, description, fields, backTo = "/students", initialValues = {}, recordId, validate, notice = "", disableSubmit = false }) {
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const navigate = useNavigate();
  async function submitForm(event) {
    event.preventDefault();
    setSaveError("");
    setSaving(true);
    try {
      const values = Object.fromEntries(new FormData(event.currentTarget).entries());
      const validationError = validate?.(values);
      if (validationError) {
        setSaveError(validationError);
        return;
      }
      await saveModuleRecord(backTo, values, recordId);
      setSaved(true);
      window.setTimeout(() => navigate(backTo), 700);
    } catch (error) {
      setSaveError(error.response?.data?.message || (error instanceof Error ? error.message : "The record could not be saved."));
    } finally {
      setSaving(false);
    }
  }
  return (
    <div className="module-page">
      <Header title={title} description={description} actions={<Link className="button button-outline" to={backTo}><ArrowLeft size={15} />Back to list</Link>} />
      <form className="panel entity-form" onSubmit={submitForm}>
        <div className="form-section-title"><span>01</span><div><h2>Basic information</h2><p>Enter the details below to update the institution records.</p></div></div>
        <div className="form-grid">{fields.map((field) => <label className={field.wide ? "field-wide" : ""} key={field.name}>{field.label}{field.type === "select" ? <select name={field.name} required={field.required !== false} disabled={field.disabled} onChange={field.onChange} {...(field.value === undefined ? { defaultValue: initialValues[field.name] || "" } : { value: field.value })}><option value="" disabled>{field.placeholder || `Select ${field.label.toLowerCase()}`}</option>{field.options.map((option) => { const value = typeof option === "string" ? option : option.value; const label = typeof option === "string" ? option : option.label; return <option key={value} value={value}>{label}</option>; })}</select> : field.type === "textarea" ? <textarea name={field.name} required={field.required !== false} defaultValue={initialValues[field.name] || ""} placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}`} rows="4" /> : <input name={field.name} required={field.required !== false} type={field.type || "text"} min={field.min} max={field.max} defaultValue={initialValues[field.name] || ""} placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}`} />}</label>)}</div>
        {notice && <p className="form-error" role="alert">{notice}</p>}
        {saveError && <p className="form-error" role="alert">{saveError}</p>}
        <div className="form-actions"><Link className="button button-outline" to={backTo}>Cancel</Link><Button type="submit" disabled={saved || saving || disableSubmit}>{saved ? <><CheckCircle2 size={16} />Saved successfully</> : saving ? "Saving..." : "Save changes"}</Button></div>
      </form>
    </div>
  );
}
