
import { apiFetch } from "./client";

const FIELDS =
  "firstName,lastName,email,phone,age,gender,company,address";

export async function fetchUsers({
  page = 1,
  pageSize = 10,
  sortBy = "",
  order = "asc",
  q = "",
  gender = "",
} = {}) {
  const skip = (page - 1) * pageSize;

  const params = new URLSearchParams({
    limit: String(pageSize),
    skip: String(skip),
    select: FIELDS,
  });

  // Server-side sorting
  if (sortBy) {
    params.set("sortBy", sortBy);
    params.set("order", order);
  }

  let endpoint = "/users";

  // Search endpoint
  if (q.trim()) {
    endpoint = "/users/search";
    params.set("q", q.trim());
  }

  // Gender filter endpoint
  else if (gender) {
    endpoint = "/users/filter";
    params.set("key", "gender");
    params.set("value", gender);
  }

  return apiFetch(`${endpoint}?${params.toString()}`);
}
