import type { Dashboard, SharedDashboard } from "../../types/dashboard";
import { generateId } from "../../utils/id";

const STORAGE_KEY = "metriclens:shared-dashboards";

function readAll(): SharedDashboard[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeAll(shares: SharedDashboard[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(shares));
}

export function createShareLink(dashboard: Dashboard): string {
  const shares = readAll();
  const existing = shares.find((share) => share.dashboard.id === dashboard.id);

  const shareId = existing?.shareId ?? generateId("share");
  const entry: SharedDashboard = {
    shareId,
    dashboard,
    sharedAt: new Date().toISOString(),
  };

  const next = existing
    ? shares.map((share) => (share.shareId === shareId ? entry : share))
    : [...shares, entry];

  writeAll(next);
  return shareId;
}

export function getSharedDashboard(shareId: string): SharedDashboard | null {
  return readAll().find((share) => share.shareId === shareId) ?? null;
}
