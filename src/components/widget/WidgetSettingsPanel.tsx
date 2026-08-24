import { useState } from "react";
import type { ChartConfiguration, Widget, WidgetType } from "../../types/widget";
import type { DataSource } from "../../types/dataSource";
import { generateId } from "../../utils/id";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { FieldGroup, Input, Label } from "../ui/Input";
import { Select } from "../ui/Select";

interface WidgetSettingsPanelProps {
  dataSource: DataSource | null;
  initialWidget?: Widget;
  onSave: (widget: Widget) => void;
  onClose: () => void;
}

const WIDGET_TYPE_LABELS: Record<WidgetType, string> = {
  kpi: "KPI",
  line: "Gráfico de linha",
  bar: "Gráfico de barras",
  pie: "Gráfico de pizza",
};

export function WidgetSettingsPanel({
  dataSource,
  initialWidget,
  onSave,
  onClose,
}: WidgetSettingsPanelProps) {
  const [type, setType] = useState<WidgetType>(initialWidget?.type ?? "kpi");
  const [title, setTitle] = useState(initialWidget?.title ?? "");
  const [config, setConfig] = useState<ChartConfiguration>(initialWidget?.config ?? {});

  const columns = dataSource?.columns ?? [];

  function updateConfig(patch: Partial<ChartConfiguration>) {
    setConfig((current) => ({ ...current, ...patch }));
  }

  function handleSave() {
    if (!title.trim()) return;

    const widget: Widget = {
      id: initialWidget?.id ?? generateId("widget"),
      type,
      title: title.trim(),
      config,
    };

    onSave(widget);
  }

  const canSave = title.trim().length > 0 && columns.length > 0;

  return (
    <Modal
      title={initialWidget ? "Editar widget" : "Adicionar widget"}
      onClose={onClose}
      width="440px"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={handleSave} disabled={!canSave}>
            Salvar widget
          </Button>
        </>
      }
    >
      {columns.length === 0 && (
        <p style={{ fontSize: 13, marginBottom: 16, color: "inherit" }}>
          Importe um CSV ou conecte uma fonte de dados antes de configurar widgets.
        </p>
      )}

      <FieldGroup>
        <Label htmlFor="widget-title">Título</Label>
        <Input
          id="widget-title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Ex: Receita por mês"
        />
      </FieldGroup>

      <FieldGroup>
        <Label htmlFor="widget-type">Tipo de widget</Label>
        <Select
          id="widget-type"
          value={type}
          onChange={(event) => setType(event.target.value as WidgetType)}
        >
          {Object.entries(WIDGET_TYPE_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </Select>
      </FieldGroup>

      {(type === "line" || type === "bar") && (
        <>
          <FieldGroup>
            <Label htmlFor="x-field">Eixo X</Label>
            <Select
              id="x-field"
              value={config.xField ?? ""}
              onChange={(event) => updateConfig({ xField: event.target.value })}
            >
              <option value="">Selecione uma coluna</option>
              {columns.map((column) => (
                <option key={column} value={column}>
                  {column}
                </option>
              ))}
            </Select>
          </FieldGroup>
          <FieldGroup>
            <Label htmlFor="y-field">Eixo Y</Label>
            <Select
              id="y-field"
              value={config.yField ?? ""}
              onChange={(event) => updateConfig({ yField: event.target.value })}
            >
              <option value="">Selecione uma coluna</option>
              {columns.map((column) => (
                <option key={column} value={column}>
                  {column}
                </option>
              ))}
            </Select>
          </FieldGroup>
        </>
      )}

      {type === "pie" && (
        <>
          <FieldGroup>
            <Label htmlFor="category-field">Categoria</Label>
            <Select
              id="category-field"
              value={config.categoryField ?? ""}
              onChange={(event) => updateConfig({ categoryField: event.target.value })}
            >
              <option value="">Selecione uma coluna</option>
              {columns.map((column) => (
                <option key={column} value={column}>
                  {column}
                </option>
              ))}
            </Select>
          </FieldGroup>
          <FieldGroup>
            <Label htmlFor="value-field">Valor</Label>
            <Select
              id="value-field"
              value={config.valueField ?? ""}
              onChange={(event) => updateConfig({ valueField: event.target.value })}
            >
              <option value="">Selecione uma coluna</option>
              {columns.map((column) => (
                <option key={column} value={column}>
                  {column}
                </option>
              ))}
            </Select>
          </FieldGroup>
        </>
      )}

      {type === "kpi" && (
        <FieldGroup>
          <Label htmlFor="kpi-field">Coluna de valor</Label>
          <Select
            id="kpi-field"
            value={config.yField ?? ""}
            onChange={(event) => updateConfig({ yField: event.target.value })}
          >
            <option value="">Selecione uma coluna</option>
            {columns.map((column) => (
              <option key={column} value={column}>
                {column}
              </option>
            ))}
          </Select>
        </FieldGroup>
      )}
    </Modal>
  );
}
