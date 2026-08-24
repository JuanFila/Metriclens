import { useDashboards } from "../contexts/DashboardsContext";
import type { Dashboard } from "../types/dashboard";
import type { Widget, WidgetPosition } from "../types/widget";
import type { DataSource } from "../types/dataSource";

export function useDashboard(id: string | undefined) {
  const { getDashboard, updateDashboard, isLoading } = useDashboards();
  const dashboard = id ? getDashboard(id) : undefined;

  function addWidget(widget: Widget, position: WidgetPosition) {
    if (!dashboard) return;
    updateDashboard({
      ...dashboard,
      widgets: [...dashboard.widgets, widget],
      layout: [...dashboard.layout, position],
    });
  }

  function updateWidget(widget: Widget) {
    if (!dashboard) return;
    updateDashboard({
      ...dashboard,
      widgets: dashboard.widgets.map((item) => (item.id === widget.id ? widget : item)),
    });
  }

  function removeWidget(widgetId: string) {
    if (!dashboard) return;
    updateDashboard({
      ...dashboard,
      widgets: dashboard.widgets.filter((item) => item.id !== widgetId),
      layout: dashboard.layout.filter((item) => item.widgetId !== widgetId),
    });
  }

  function duplicateWidget(widget: Widget) {
    if (!dashboard) return;
    const original = dashboard.layout.find((item) => item.widgetId === widget.id);
    const newWidget: Widget = {
      ...widget,
      id: `${widget.id}_copy_${Date.now()}`,
      title: `${widget.title} (cópia)`,
    };
    const newPosition: WidgetPosition = {
      widgetId: newWidget.id,
      x: original?.x ?? 0,
      y: (original?.y ?? 0) + (original?.h ?? 4),
      w: original?.w ?? 4,
      h: original?.h ?? 8,
    };

    updateDashboard({
      ...dashboard,
      widgets: [...dashboard.widgets, newWidget],
      layout: [...dashboard.layout, newPosition],
    });
  }

  function updateLayout(layout: WidgetPosition[]) {
    if (!dashboard) return;
    updateDashboard({ ...dashboard, layout });
  }

  function setDataSource(dataSource: DataSource) {
    if (!dashboard) return;
    updateDashboard({ ...dashboard, dataSource });
  }

  function renameDashboard(updates: Partial<Pick<Dashboard, "name" | "description">>) {
    if (!dashboard) return;
    updateDashboard({ ...dashboard, ...updates });
  }

  return {
    dashboard,
    isLoading,
    addWidget,
    updateWidget,
    removeWidget,
    duplicateWidget,
    updateLayout,
    setDataSource,
    renameDashboard,
  };
}
