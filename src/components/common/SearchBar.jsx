import { useEffect, useRef, useState } from "react";
import { Command, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { searchItems, students } from "../../utils/mockData.js";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const wrapperRef = useRef(null);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    function handleOutsideClick(event) {
      if (!wrapperRef.current?.contains(event.target)) {
        setOpen(false);
        setMobileSearchOpen(false);
      }
    }
    function handleShortcut(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        wrapperRef.current?.querySelector("input")?.focus();
        setOpen(true);
      }
      if (event.key === "Escape") {
        setOpen(false);
        setMobileSearchOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleShortcut);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleShortcut);
    };
  }, []);

  const term = query.trim().toLowerCase();
  const matches = term
    ? [
      ...students
        .filter((student) => `${student.name} ${student.id} ${student.course}`.toLowerCase().includes(term))
        .map((student) => ({ label: student.name, to: "/students", type: "Student" })),
        ...searchItems.filter((item) => item.label.toLowerCase().includes(term)),
      ].slice(0, 6)
    : searchItems.slice(0, 4);

  return (
    <div className={`search-wrap ${mobileSearchOpen ? "mobile-search-open" : ""}`} ref={wrapperRef}>
      <label className="global-search" onClick={() => {
        if (window.matchMedia("(max-width: 620px)").matches && !mobileSearchOpen) {
          setMobileSearchOpen(true);
          setOpen(true);
          window.setTimeout(() => inputRef.current?.focus(), 0);
        }
      }}>
        <Search size={17} />
        <input
          ref={inputRef}
          aria-label="Search students, courses, or anything"
          placeholder="Search students, courses, or anything..."
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(event) => { setQuery(event.target.value); setOpen(true); }}
        />
        <kbd><Command size={11} /> K</kbd>
      </label>
      {open && (
        <div className="search-results">
          <p>{term ? "SEARCH RESULTS" : "QUICK LINKS"}</p>
          {matches.length ? matches.map((item) => (
            <button key={`${item.type}-${item.label}`} onClick={() => { navigate(item.to); setQuery(""); setOpen(false); setMobileSearchOpen(false); }}>
              <span><Search size={15} />{item.label}</span><small>{item.type}</small>
            </button>
          )) : <span className="search-empty">No matches found. Try another search.</span>}
        </div>
      )}
    </div>
  );
}
