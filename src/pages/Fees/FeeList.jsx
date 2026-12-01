import ModulePage from "../../components/common/ModulePage.jsx";

export default function FeeList() {
  return <ModulePage title="Fees" description="Review fee records, collected amounts, and outstanding balances." dataKey="Fees" actionLabel="Add Fee" actionTo="/fees/new" secondaryActionLabel="Record Payment" secondaryActionTo="/fees/add-payment" columns={[{ key: "id", label: "Fee ID" }, { key: "name", label: "Student" }, { key: "title", label: "Fee" }, { key: "amount", label: "Total" }, { key: "amountPaid", label: "Paid" }, { key: "dueDate", label: "Due date" }, { key: "status", label: "Status" }]} />;
}
