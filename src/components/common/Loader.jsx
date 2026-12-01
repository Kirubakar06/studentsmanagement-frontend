export default function Loader({ label = "Loading EDUCARE dashboard" }) {
  return <div className="loading-state" role="status"><span className="loading-spinner" /><span>{label}</span></div>;
}
