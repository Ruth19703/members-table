
import { useState, useEffect, useCallback } from "react";

function readParams() {
  const searchParams = new URLSearchParams(window.location.search);

  return {
    page: Math.max(1, Number(searchParams.get("page")) || 1),
    pageSize: [10, 20, 50].includes(
      Number(searchParams.get("pageSize"))
    )
      ? Number(searchParams.get("pageSize"))
      : 10,
    sortBy: searchParams.get("sortBy") || "",
    order: searchParams.get("order") === "desc" ? "desc" : "asc",
    q: searchParams.get("q") || "",
    gender: searchParams.get("gender") || "",
  };
}

export function useTableParams() {
  const [params, setParams] = useState(readParams);

  // Listen for browser Back and Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setParams(readParams());
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const update = useCallback(
    (updates) => {
      setParams((currentParams) => {
        const hasOtherChanges = Object.keys(updates).some(
          (key) => key !== "page"
        );

        const nextParams = {
          ...currentParams,
          ...updates,
          ...(hasOtherChanges ? { page: 1 } : {}),
        };

        const searchParams = new URLSearchParams();

        if (nextParams.page !== 1) {
          searchParams.set("page", String(nextParams.page));
        }

        if (nextParams.pageSize !== 10) {
          searchParams.set("pageSize", String(nextParams.pageSize));
        }

        if (nextParams.sortBy) {
          searchParams.set("sortBy", nextParams.sortBy);
        }

        if (nextParams.sortBy && nextParams.order !== "asc") {
          searchParams.set("order", nextParams.order);
        }

        if (nextParams.q) {
          searchParams.set("q", nextParams.q);
        }

        if (nextParams.gender) {
          searchParams.set("gender", nextParams.gender);
        }

        const queryString = searchParams.toString();

        const newUrl = queryString
          ? `${window.location.pathname}?${queryString}`
          : window.location.pathname;

        window.history.pushState({}, "", newUrl);

        return nextParams;
      });
    },
    []
  );

  return { params, update };
}
