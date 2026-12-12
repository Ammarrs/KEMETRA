import React, { createContext, useCallback, useContext, useState } from "react";
import api from "../../services/api.js";

const AdminOverviewContext = createContext();
const BASE = import.meta.VITE_API_BASE_URL

export function AdminOverviewProvider({ children }) {
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchOverview = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await api.get(`${BASE}/api/v1/admin/dashboard/overview`);

      setOverview(response.data.data);
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to fetch dashboard overview",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <AdminOverviewContext.Provider
      value={{
        overview,
        loading,
        error,
        fetchOverview,
      }}
    >
      {children}
    </AdminOverviewContext.Provider>
  );
}

export const useAdminOverview = () => {
  const context = useContext(AdminOverviewContext);

  if (!context) {
    throw new Error(
      "useAdminOverview must be used within AdminOverviewProvider"
    );
  }

  return context;
};
