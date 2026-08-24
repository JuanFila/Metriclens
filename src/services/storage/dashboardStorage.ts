import type { Dashboard } from "../../types/dashboard";

const STORAGE_KEY = "metriclens:dashboards";

function readAll(): Dashboard[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeAll(dashboards: Dashboard[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(dashboards));
}

export function getAllDashboards(): Dashboard[] {
  return readAll();
}

export function getDashboardById(id: string): Dashboard | null {
  return readAll().find((dashboard) => dashboard.id === id) ?? null;
}

export function saveDashboard(dashboard: Dashboard): void {
  const dashboards = readAll();
  const index = dashboards.findIndex((item) => item.id === dashboard.id);

  if (index === -1) {
    dashboards.push(dashboard);
  } else {
    dashboards[index] = dashboard;
  }

  writeAll(dashboards);
}

export function removeDashboard(id: string): void {
  const dashboards = readAll().filter((dashboard) => dashboard.id !== id);
  writeAll(dashboards);
}

export function seedDashboardIfEmpty(seed: Dashboard): void {
  const dashboards = readAll();
  if (dashboards.length === 0) {
    writeAll([seed]);
  }
}
