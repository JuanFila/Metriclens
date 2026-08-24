import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { Dashboard, DashboardSummary } from "../types/dashboard";
import {
  getAllDashboards,
  removeDashboard,
  saveDashboard,
  seedDashboardIfEmpty,
} from "../services/storage/dashboardStorage";
import { buildMockDashboard } from "../data/mockDashboard";
import { generateId } from "../utils/id";

interface DashboardsContextValue {
  dashboards: Dashboard[];
  summaries: DashboardSummary[];
  isLoading: boolean;
  createDashboard: (name: string, description?: string) => Dashboard;
  updateDashboard: (dashboard: Dashboard) => void;
  deleteDashboard: (id: string) => void;
  getDashboard: (id: string) => Dashboard | undefined;
}

const DashboardsContext = createContext<DashboardsContextValue | null>(null);

export function DashboardsProvider({ children }: { children: ReactNode }) {
  const [dashboards, setDashboards] = useState<Dashboard[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    seedDashboardIfEmpty(buildMockDashboard(generateId("dash")));
    setDashboards(getAllDashboards());
    setIsLoading(false);
  }, []);

  function createDashboard(name: string, description?: string): Dashboard {
    const now = new Date().toISOString();
    const dashboard: Dashboard = {
      id: generateId("dash"),
      name,
      description,
      createdAt: now,
      updatedAt: now,
      widgets: [],
      layout: [],
      dataSource: null,
    };

    saveDashboard(dashboard);
    setDashboards((current) => [...current, dashboard]);
    return dashboard;
  }

  function updateDashboard(dashboard: Dashboard): void {
    const updated: Dashboard = { ...dashboard, updatedAt: new Date().toISOString() };
    saveDashboard(updated);
    setDashboards((current) =>
      current.map((item) => (item.id === updated.id ? updated : item))
    );
  }

  function deleteDashboard(id: string): void {
    removeDashboard(id);
    setDashboards((current) => current.filter((item) => item.id !== id));
  }

  function getDashboard(id: string): Dashboard | undefined {
    return dashboards.find((item) => item.id === id);
  }

  const summaries = useMemo<DashboardSummary[]>(
    () =>
      dashboards
        .map((dashboard) => ({
          id: dashboard.id,
          name: dashboard.name,
          description: dashboard.description,
          createdAt: dashboard.createdAt,
          updatedAt: dashboard.updatedAt,
          widgetCount: dashboard.widgets.length,
        }))
        .sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1)),
    [dashboards]
  );

  return (
    <DashboardsContext.Provider
      value={{
        dashboards,
        summaries,
        isLoading,
        createDashboard,
        updateDashboard,
        deleteDashboard,
        getDashboard,
      }}
    >
      {children}
    </DashboardsContext.Provider>
  );
}

export function useDashboards() {
  const context = useContext(DashboardsContext);
  if (!context) throw new Error("useDashboards deve ser usado dentro de DashboardsProvider");
  return context;
}
