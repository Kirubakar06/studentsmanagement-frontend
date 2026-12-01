import EntityForm from "../../components/common/EntityForm.jsx";

export default function ComposeNotice() {
  return <EntityForm title="Send Notice" description="Publish an announcement to the institution notification feed." backTo="/notifications" fields={[{ name: "title", label: "Notice title" }, { name: "message", label: "Message", type: "textarea", wide: true }]} />;
}
