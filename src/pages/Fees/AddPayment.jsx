import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import Button from "../../components/common/Button.jsx";
import Header from "../../components/layout/Header.jsx";
import Loader from "../../components/common/Loader.jsx";
import { getFees, saveFeePayment } from "../../utils/recordRepository.js";

export default function AddPayment() {
  const [fees, setFees] = useState(null);
  const [feeId, setFeeId] = useState("");
  const [amountPaid, setAmountPaid] = useState("");
  const [loadingError, setLoadingError] = useState("");
  const [saveError, setSaveError] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    getFees()
      .then((items) => {
        if (!active) return;
        const unpaidFees = items.filter((fee) => Number(fee.amountPaid) < Number(fee.amount));
        setFees(unpaidFees);
        if (unpaidFees.length) {
          setFeeId(String(unpaidFees[0].id));
          setAmountPaid(String(Number(unpaidFees[0].amountPaid) || 0));
        }
      })
      .catch((requestError) => {
        if (active) setLoadingError(requestError.response?.data?.message || "Could not load fee records from the backend.");
      });
    return () => { active = false; };
  }, []);

  const selectedFee = useMemo(() => fees?.find((fee) => String(fee.id) === feeId), [fees, feeId]);

  async function submitPayment(event) {
    event.preventDefault();
    setSaveError("");
    if (!selectedFee) {
      setSaveError("Select an unpaid fee record.");
      return;
    }
    const paidValue = Number(amountPaid);
    if (!Number.isFinite(paidValue) || paidValue < Number(selectedFee.amountPaid) || paidValue > Number(selectedFee.amount)) {
      setSaveError("Enter the cumulative paid amount between the current paid amount and the total fee.");
      return;
    }

    setSaving(true);
    try {
      await saveFeePayment(selectedFee.id, paidValue);
      setSaved(true);
      window.setTimeout(() => navigate("/fees"), 700);
    } catch (requestError) {
      setSaveError(requestError.response?.data?.message || "Could not save this payment to the backend.");
    } finally {
      setSaving(false);
    }
  }

  if (loadingError) return <div className="module-page"><Header title="Record Payment" description="Update the amount paid against a fee record." actions={<Link className="button button-outline" to="/fees">Back to fees</Link>} /><p className="form-error" role="alert">{loadingError}</p></div>;
  if (!fees) return <Loader label="Loading fee records" />;
  if (!fees.length) return <div className="module-page"><Header title="Record Payment" description="Update the amount paid against a fee record." actions={<Link className="button button-outline" to="/fees">Back to fees</Link>} /><p className="empty-table">No unpaid fee records. <Link to="/fees/new">Add a fee first.</Link></p></div>;

  return (
    <div className="module-page">
      <Header title="Record Payment" description="Update the cumulative amount paid against a fee record." actions={<Link className="button button-outline" to="/fees"><ArrowLeft size={15} />Back to fees</Link>} />
      <form className="panel entity-form" onSubmit={submitPayment}>
        <div className="form-section-title"><span>01</span><div><h2>Payment details</h2><p>The backend stores the total amount paid for each fee.</p></div></div>
        <div className="form-grid">
          <label className="field-wide">Fee record<select value={feeId} onChange={(event) => {
            const nextFeeId = event.target.value;
            const nextFee = fees.find((fee) => String(fee.id) === nextFeeId);
            setFeeId(nextFeeId);
            setAmountPaid(String(Number(nextFee?.amountPaid) || 0));
          }} required>{fees.map((fee) => <option key={fee.id} value={fee.id}>{fee.studentName} · {fee.title} · {Number(fee.amountPaid).toLocaleString("en-IN")} / {Number(fee.amount).toLocaleString("en-IN")}</option>)}</select></label>
          {selectedFee && <p className="field-wide">Current paid amount: ₹{Number(selectedFee.amountPaid).toLocaleString("en-IN")} · Total fee: ₹{Number(selectedFee.amount).toLocaleString("en-IN")}</p>}
          <label>Total paid so far (₹)<input type="number" value={amountPaid} min={selectedFee?.amountPaid || 0} max={selectedFee?.amount || 0} step="0.01" onChange={(event) => setAmountPaid(event.target.value)} required /></label>
        </div>
        {saveError && <p className="form-error" role="alert">{saveError}</p>}
        <div className="form-actions"><Link className="button button-outline" to="/fees">Cancel</Link><Button type="submit" disabled={saving || saved}>{saved ? <><CheckCircle2 size={16} />Payment saved</> : saving ? "Saving payment..." : "Save payment"}</Button></div>
      </form>
    </div>
  );
}
