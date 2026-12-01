import { useEffect, useState } from "react";
import { getStudents } from "../services/studentService.js";

export function useStudents() {
  const [students, setStudents] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    getStudents()
      .then((data) => {
        if (active) setStudents(data);
      })
      .catch((requestError) => {
        if (active) setError(requestError);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return { students, error, loading };
}
