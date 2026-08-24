export type WidgetType = "kpi" | "line" | "bar" | "pie";

export interface ChartConfiguration {
  xField?: string;
  yField?: string;
  categoryField?: string;
  valueField?: string;
}

export interface Widget {
  id: string;
  type: WidgetType;
  title: string;
  config: ChartConfiguration;
}

export interface WidgetPosition {
  widgetId: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface WidgetData {
  labels: string[];
  values: number[];
  raw: Record<string, unknown>[];
}
