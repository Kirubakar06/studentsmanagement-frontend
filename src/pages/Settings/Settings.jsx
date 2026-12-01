import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import Header from "../../components/layout/Header.jsx";
import Button from "../../components/common/Button.jsx";
import Loader from "../../components/common/Loader.jsx";
import { getSettings, saveSettings } from "../../utils/recordRepository.js";

export default function Settings() {
  const [settings, setSettings] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getSettings()
      .then((data) => {
        if (active) setSettings(data);
      })
      .catch((requestError) => {
        if (active) setError(requestError.response?.data?.message || "Could not load preferences from the backend.");
      });
    return () => { active = false; };
  }, []);

  async function submitSettings(event) {
    event.preventDefault();
    setSaving(true);
    setSaved(false);
    setError("");
    try {
      const formData = new FormData(event.currentTarget);
      const values = {
        theme: formData.get("theme"),
        notificationsEnabled: formData.get("notificationsEnabled") === "on",
      };
      const response = await saveSettings(values);
      setSettings(response.data);
      setSaved(true);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not save preferences to the backend.");
    } finally {
      setSaving(false);
    }
  }

  if (!settings && !error) return <Loader label="Loading settings" />;

  return (
    <div className="module-page">
      <Header title="Settings" description="Manage preferences stored in your EDUCARE account." />
      <form className="panel settings-panel" onSubmit={submitSettings}>
        <div className="form-section-title"><span>01</span><div><h2>Account preferences</h2><p>These preferences are saved to your backend account.</p></div></div>
        {error && <p className="form-error" role="alert">{error}</p>}
        {settings && <div className="form-grid">
          <label>Theme<select name="theme" defaultValue={settings.theme}><option value="light">Light</option><option value="dark">Dark</option><option value="system">System</option></select></label>
          <label className="settings-checkbox">Notifications enabled<input name="notificationsEnabled" type="checkbox" defaultChecked={settings.notificationsEnabled} /></label>
        </div>}
        <div className="settings-save"><Button type="submit" disabled={saving || !settings}>{saved ? <><Check size={16} />Preferences saved</> : saving ? "Saving..." : "Save preferences"}</Button></div>
      </form>
    </div>
  );
}
