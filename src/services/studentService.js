import { apiRequest } from "./api.js";

export function getStudents() {
  return apiRequest("/students");
}
