import { apiRequest } from "./api.js";

export function getCourses() {
  return apiRequest("/courses");
}
