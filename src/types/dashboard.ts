import type { Widget, WidgetPosition } from "./widget";
import type { DataSource } from "./dataSource";

export interface Dashboard {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
  widgets: Widget[];
  layout: WidgetPosition[];
  dataSource: DataSource | null;
}

export interface DashboardSummary {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
  widgetCount: number;
}

export interface SharedDashboard {
  shareId: string;
  dashboard: Dashboard;
  sharedAt: string;
}
