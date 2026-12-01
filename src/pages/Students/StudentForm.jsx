import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import EntityForm from "../../components/common/EntityForm.jsx";
import Loader from "../../components/common/Loader.jsx";
import { getDepartmentSections, getDepartments, getModuleRecord } from "../../utils/recordRepository.js";

export default function StudentForm({ recordId }) {
  const location = useLocation();
  const [departments, setDepartments] = useState([]);
  const [sections, setSections] = useState([]);
  const [initialValues, setInitialValues] = useState(null);
  const [departmentId, setDepartmentId] = useState("");
  const [sectionId, setSectionId] = useState("");
  const [sectionsLoadedFor, setSectionsLoadedFor] = useState("");
  const [sectionsLoading, setSectionsLoading] = useState(false);
  const [sectionsError, setSectionsError] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function loadFormData() {
      const [items, record] = await Promise.all([getDepartments(), recordId ? getModuleRecord("Students", recordId) : Promise.resolve(null)]);
      const values = record?.values || {};
      const requestedDepartmentId = new URLSearchParams(location.search).get("departmentId");
      const requestedDepartment = items.find((department) => String(department.id) === requestedDepartmentId);
      const selectedDepartmentId = String(values.departmentId || requestedDepartment?.id || "");
      const sectionItems = selectedDepartmentId ? await getDepartmentSections(selectedDepartmentId) : [];
      if (!active) return;
      setDepartments(items.map(({ id, code, name }) => ({ value: String(id), label: `${code} · ${name}` })));
      setSections(sectionItems.map(({ id, name }) => ({ value: String(id), label: name })));
      setDepartmentId(selectedDepartmentId);
      setSectionId(String(values.sectionId || ""));
      setSectionsLoadedFor(selectedDepartmentId);
      setInitialValues({ ...values, departmentId: selectedDepartmentId });
    }

    loadFormData().catch((requestError) => {
      if (active) setError(requestError.response?.data?.message || "Could not load student form data.");
    });
    return () => { active = false; };
  }, [recordId, location.search]);

  useEffect(() => {
    if (!departmentId) {
      setSections([]);
      setSectionsLoading(false);
      setSectionId("");
      return undefined;
    }
    if (sectionsLoadedFor === departmentId) return undefined;

    let active = true;
    setSectionsLoading(true);
    setSectionsError("");
    getDepartmentSections(departmentId)
      .then((items) => {
        if (!active) return;
        setSections(items.map(({ id, name }) => ({ value: String(id), label: name })));
        setSectionsLoadedFor(departmentId);
      })
      .catch((requestError) => {
        if (active) {
          setSectionsError(requestError.response?.data?.message || "Could not load sections for this department.");
          setSectionsLoadedFor(departmentId);
        }
      })
      .finally(() => {
        if (active) setSectionsLoading(false);
      });
    return () => { active = false; };
  }, [departmentId, sectionsLoadedFor]);

  if (error) return <p className="form-error" role="alert">{error}</p>;
  if (!initialValues) return <Loader label="Loading student form" />;

  const fields = [
    { name: "name", label: "Full name" },
    { name: "admissionNo", label: "Admission number" },
    {
      name: "departmentId",
      label: "Department",
      type: "select",
      options: departments,
      value: departmentId,
      onChange: (event) => {
        setDepartmentId(event.target.value);
        setSectionId("");
        setSections([]);
        setSectionsLoadedFor("");
        setSectionsError("");
      },
    },
    {
      name: "sectionId",
      label: "Section",
      type: "select",
      required: false,
      value: sectionId,
      disabled: !departmentId || sectionsLoading || sectionsLoadedFor !== departmentId,
      placeholder: !departmentId ? "Select department first" : sectionsLoading ? "Loading sections..." : sections.length ? "Select section" : "No sections available",
      options: sections,
      onChange: (event) => setSectionId(event.target.value),
    },
    { name: "course", label: "Course" },
    { name: "age", label: "Age", type: "number", min: 1, max: 120, required: false },
    { name: "dateOfBirth", label: "Date of birth", type: "date", required: false },
    { name: "transportMode", label: "Transport mode", type: "select", required: false, options: [{ value: "hostel", label: "Hostel" }, { value: "day_scholar", label: "Day Scholar" }, { value: "college_bus", label: "College Bus" }] },
    { name: "email", label: "Email address", type: "email", required: false },
    { name: "phone", label: "Phone number", type: "tel", required: false },
    { name: "enrolledOn", label: "Enrollment date", type: "date", required: false },
    { name: "address", label: "Address", wide: true, required: false },
  ];

  return <EntityForm title={recordId ? "Edit Student" : "Add Student"} description={recordId ? "Update student information and academic details." : "Create a student profile and add them to your institution."} backTo="/students" initialValues={initialValues} fields={fields} recordId={recordId} notice={sectionsError} disableSubmit={Boolean(departmentId && (sectionsLoading || sectionsLoadedFor !== departmentId))} validate={(values) => !recordId && !values.age && !values.dateOfBirth ? "Enter the student's age or date of birth." : ""} />;
}
