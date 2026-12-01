import ModulePage from "../../components/common/ModulePage.jsx";

export default function Notifications() {
  return <ModulePage title="Notifications" description="Create and review institution announcements." dataKey="Notifications" actionLabel="Send Notice" actionTo="/notifications/new" columns={[{ key: "id", label: "Notice ID" }, { key: "name", label: "Notification" }, { key: "message", label: "Message" }, { key: "date", label: "Sent" }, { key: "status", label: "Status" }]} />;
}
