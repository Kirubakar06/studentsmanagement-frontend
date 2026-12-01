import { apiRequest } from "./api.js";

export function getTeachers() {
  return apiRequest("/teachers");
}
