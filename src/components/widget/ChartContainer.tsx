import type { Widget } from "../../types/widget";
import { adaptDataForWidget, isWidgetConfigured } from "../../utils/dataAdapters";
import type { DataSource } from "../../types/dataSource";
import { EmptyState } from "../feedback/EmptyState";
import { BarChart3 } from "lucide-react";
import { KpiContent } from "./charts/KpiContent";
import { LineChartContent } from "./charts/LineChartContent";
import { BarChartContent } from "./charts/BarChartContent";
import { PieChartContent } from "./charts/PieChartContent";

interface ChartContainerProps {
  widget: Widget;
  dataSource: DataSource | null;
}

export function ChartContainer({ widget, dataSource }: ChartContainerProps) {
  if (!dataSource) {
    return (
      <EmptyState
        icon={<BarChart3 size={18} />}
        title="Sem fonte de dados"
        description="Importe um CSV ou conecte uma API no dashboard."
      />
    );
  }

  if (!isWidgetConfigured(widget)) {
    return (
      <EmptyState
        icon={<BarChart3 size={18} />}
        title="Widget não configurado"
        description="Edite este widget e selecione as colunas necessárias."
      />
    );
  }

  const data = adaptDataForWidget(dataSource, widget);

  if (data.values.length === 0) {
    return (
      <EmptyState
        icon={<BarChart3 size={18} />}
        title="Sem dados para exibir"
        description="As colunas selecionadas não retornaram valores."
      />
    );
  }

  switch (widget.type) {
    case "kpi":
      return <KpiContent data={data} />;
    case "line":
      return <LineChartContent data={data} />;
    case "bar":
      return <BarChartContent data={data} />;
    case "pie":
      return <PieChartContent data={data} />;
    default:
      return null;
  }
}
