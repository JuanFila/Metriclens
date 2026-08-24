import { Responsive, WidthProvider } from "react-grid-layout";
import type { Layout } from "react-grid-layout";
import styled from "styled-components";
import type { Widget as WidgetModel, WidgetPosition } from "../../types/widget";
import type { DataSource } from "../../types/dataSource";
import { Widget } from "../widget/Widget";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";

const ResponsiveGridLayout = WidthProvider(Responsive);

const Wrapper = styled.div`
  padding: 20px 28px 40px;
`;

interface DashboardGridProps {
  widgets: WidgetModel[];
  layout: WidgetPosition[];
  dataSource: DataSource | null;
  onLayoutChange: (layout: WidgetPosition[]) => void;
  onEditWidget: (widget: WidgetModel) => void;
  onDuplicateWidget: (widget: WidgetModel) => void;
  onRemoveWidget: (widgetId: string) => void;
  readOnly?: boolean;
}

function toGridLayout(positions: WidgetPosition[]): Layout[] {
  return positions.map((position) => ({
    i: position.widgetId,
    x: position.x,
    y: position.y,
    w: position.w,
    h: position.h,
    minW: 3,
    minH: 4,
  }));
}

export function DashboardGrid({
  widgets,
  layout,
  dataSource,
  onLayoutChange,
  onEditWidget,
  onDuplicateWidget,
  onRemoveWidget,
  readOnly,
}: DashboardGridProps) {
  function handleChange(newLayout: Layout[]) {
    if (readOnly) return;
    onLayoutChange(
      newLayout.map((item) => ({
        widgetId: item.i,
        x: item.x,
        y: item.y,
        w: item.w,
        h: item.h,
      }))
    );
  }

  return (
    <Wrapper>
      <ResponsiveGridLayout
        className="layout"
        layouts={{ lg: toGridLayout(layout), md: toGridLayout(layout), sm: toGridLayout(layout) }}
        breakpoints={{ lg: 1080, md: 768, sm: 0 }}
        cols={{ lg: 12, md: 8, sm: 1 }}
        rowHeight={28}
        onLayoutChange={handleChange}
        isDraggable={!readOnly}
        isResizable={!readOnly}
        draggableCancel=".no-drag"
        compactType="vertical"
      >
        {widgets.map((widget) => (
          <div key={widget.id}>
            <Widget
              widget={widget}
              dataSource={dataSource}
              onEdit={() => onEditWidget(widget)}
              onDuplicate={() => onDuplicateWidget(widget)}
              onRemove={() => onRemoveWidget(widget.id)}
              readOnly={readOnly}
            />
          </div>
        ))}
      </ResponsiveGridLayout>
    </Wrapper>
  );
}
