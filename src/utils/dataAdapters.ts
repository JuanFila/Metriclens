import type { ChartConfiguration, Widget, WidgetData } from "../types/widget";
import type { CsvRow, DataSource } from "../types/dataSource";

function toNumber(value: unknown): number {
  if (typeof value === "number") return value;
  if (typeof value === "string") {
    const parsed = Number(value.replace(",", "."));
    return Number.isFinite(parsed) ? parsed : 0;
  }
  return 0;
}

function buildFromXY(rows: CsvRow[], config: ChartConfiguration): WidgetData {
  const { xField, yField } = config;
  if (!xField || !yField) {
    return { labels: [], values: [], raw: rows };
  }

  return {
    labels: rows.map((row) => row[xField] ?? ""),
    values: rows.map((row) => toNumber(row[yField])),
    raw: rows,
  };
}

function buildFromCategoryValue(rows: CsvRow[], config: ChartConfiguration): WidgetData {
  const { categoryField, valueField } = config;
  if (!categoryField || !valueField) {
    return { labels: [], values: [], raw: rows };
  }

  const totals = new Map<string, number>();
  for (const row of rows) {
    const category = row[categoryField] ?? "Sem categoria";
    const value = toNumber(row[valueField]);
    totals.set(category, (totals.get(category) ?? 0) + value);
  }

  return {
    labels: Array.from(totals.keys()),
    values: Array.from(totals.values()),
    raw: rows,
  };
}

function buildKpiData(rows: CsvRow[], config: ChartConfiguration): WidgetData {
  const { yField, valueField } = config;
  const field = yField ?? valueField;
  if (!field) {
    return { labels: [], values: [], raw: rows };
  }

  const total = rows.reduce((sum, row) => sum + toNumber(row[field]), 0);
  const half = Math.floor(rows.length / 2);
  const firstHalf = rows.slice(0, half).reduce((sum, row) => sum + toNumber(row[field]), 0);
  const secondHalf = rows.slice(half).reduce((sum, row) => sum + toNumber(row[field]), 0);
  const variation = firstHalf === 0 ? 0 : ((secondHalf - firstHalf) / Math.abs(firstHalf)) * 100;

  return {
    labels: ["total", "variation"],
    values: [total, variation],
    raw: rows,
  };
}

export function adaptDataForWidget(dataSource: DataSource | null, widget: Widget): WidgetData {
  if (!dataSource || dataSource.rows.length === 0) {
    return { labels: [], values: [], raw: [] };
  }

  const { rows } = dataSource;

  switch (widget.type) {
    case "kpi":
      return buildKpiData(rows, widget.config);
    case "line":
    case "bar":
      return buildFromXY(rows, widget.config);
    case "pie":
      return buildFromCategoryValue(rows, widget.config);
    default:
      return { labels: [], values: [], raw: rows };
  }
}

export function isWidgetConfigured(widget: Widget): boolean {
  const { xField, yField, categoryField, valueField } = widget.config;
  if (widget.type === "kpi") return Boolean(yField ?? valueField);
  if (widget.type === "pie") return Boolean(categoryField && valueField);
  return Boolean(xField && yField);
}
