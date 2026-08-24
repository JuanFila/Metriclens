import type { Dashboard } from "../types/dashboard";
import type { CsvRow } from "../types/dataSource";

const demoRows: CsvRow[] = [
  { month: "Jan", category: "Assinaturas", revenue: "8200", newCustomers: "34" },
  { month: "Fev", category: "Assinaturas", revenue: "8900", newCustomers: "41" },
  { month: "Mar", category: "Assinaturas", revenue: "9700", newCustomers: "38" },
  { month: "Abr", category: "Consultoria", revenue: "10400", newCustomers: "45" },
  { month: "Mai", category: "Consultoria", revenue: "11250", newCustomers: "52" },
  { month: "Jun", category: "Produtos", revenue: "12450", newCustomers: "58" },
];

export function buildMockDashboard(id: string): Dashboard {
  const now = new Date().toISOString();

  return {
    id,
    name: "Dashboard Financeiro",
    description: "Visão geral de receita e novos clientes nos últimos 6 meses",
    createdAt: now,
    updatedAt: now,
    dataSource: {
      type: "csv",
      fileName: "receita-demo.csv",
      columns: ["month", "category", "revenue", "newCustomers"],
      rows: demoRows,
      importedAt: now,
    },
    widgets: [
      {
        id: "widget_kpi_revenue",
        type: "kpi",
        title: "Receita total",
        config: { yField: "revenue" },
      },
      {
        id: "widget_line_revenue",
        type: "line",
        title: "Receita por mês",
        config: { xField: "month", yField: "revenue" },
      },
      {
        id: "widget_bar_customers",
        type: "bar",
        title: "Novos clientes por mês",
        config: { xField: "month", yField: "newCustomers" },
      },
      {
        id: "widget_pie_category",
        type: "pie",
        title: "Receita por categoria",
        config: { categoryField: "category", valueField: "revenue" },
      },
    ],
    layout: [
      { widgetId: "widget_kpi_revenue", x: 0, y: 0, w: 3, h: 4 },
      { widgetId: "widget_line_revenue", x: 3, y: 0, w: 9, h: 8 },
      { widgetId: "widget_bar_customers", x: 0, y: 4, w: 6, h: 8 },
      { widgetId: "widget_pie_category", x: 6, y: 4, w: 6, h: 8 },
    ],
  };
}
