import { apiRequest } from "./api.js";

export async function signIn(credentials) {
  const result = await apiRequest("/auth/login", {
    method: "POST",
    data: credentials,
  });
  window.sessionStorage.setItem("educare:token", result.token);
  window.sessionStorage.setItem("educare:user", JSON.stringify(result.data));
  return result.data;
}

export function signOut() {
  window.sessionStorage.removeItem("educare:token");
  window.sessionStorage.removeItem("educare:user");
}
