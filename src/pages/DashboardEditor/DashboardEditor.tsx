import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { LayoutGrid, Plus, Share2 } from "lucide-react";
import { Header } from "../../components/layout/Header";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { EmptyState } from "../../components/feedback/EmptyState";
import { LoadingState } from "../../components/feedback/LoadingState";
import { ConfirmDialog } from "../../components/feedback/ConfirmDialog";
import { DashboardGrid } from "../../components/dashboard/DashboardGrid";
import { DataSourceModal } from "../../components/dashboard/DataSourceModal";
import { DataSourceIndicator } from "../../components/dashboard/DataSourceIndicator";
import { WidgetSettingsPanel } from "../../components/widget/WidgetSettingsPanel";
import { useDashboard } from "../../hooks/useDashboard";
import { useToast } from "../../contexts/ToastContext";
import { createShareLink } from "../../services/storage/shareStorage";
import type { Widget } from "../../types/widget";

export function DashboardEditor() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const {
    dashboard,
    isLoading,
    addWidget,
    updateWidget,
    removeWidget,
    duplicateWidget,
    updateLayout,
    setDataSource,
  } = useDashboard(id);

  const [isDataSourceOpen, setIsDataSourceOpen] = useState(false);
  const [editingWidget, setEditingWidget] = useState<Widget | "new" | null>(null);
  const [pendingRemoveId, setPendingRemoveId] = useState<string | null>(null);

  if (isLoading) {
    return <LoadingState label="Carregando dashboard..." />;
  }

  if (!dashboard) {
    return (
      <EmptyState
        icon={<LayoutGrid size={20} />}
        title="Dashboard não encontrado"
        description="O dashboard que você tentou abrir não existe ou foi removido."
        action={<Button onClick={() => navigate("/dashboards")}>Voltar para dashboards</Button>}
      />
    );
  }

  function handleShare() {
    if (!dashboard) return;
    const shareId = createShareLink(dashboard);
    const url = `${window.location.origin}/share/${shareId}`;
    navigator.clipboard?.writeText(url).catch(() => undefined);
    showToast("Link de compartilhamento copiado", "success");
  }

  function handleSaveWidget(widget: Widget) {
    if (editingWidget === "new") {
      const position = {
        widgetId: widget.id,
        x: 0,
        y: Infinity,
        w: widget.type === "kpi" ? 3 : 6,
        h: widget.type === "kpi" ? 4 : 8,
      };
      addWidget(widget, position);
      showToast("Widget adicionado", "success");
    } else {
      updateWidget(widget);
      showToast("Widget atualizado", "success");
    }
    setEditingWidget(null);
  }

  function handleConfirmRemove() {
    if (!pendingRemoveId) return;
    removeWidget(pendingRemoveId);
    setPendingRemoveId(null);
    showToast("Widget removido", "success");
  }

  return (
    <>
      <Header
        title={dashboard.name}
        subtitle={dashboard.description}
        actions={
          <>
            <DataSourceIndicator
              dataSource={dashboard.dataSource}
              onClick={() => setIsDataSourceOpen(true)}
            />
            <Button variant="secondary" onClick={handleShare}>
              <Share2 size={15} />
              Compartilhar
            </Button>
            <Button onClick={() => setEditingWidget("new")}>
              <Plus size={15} />
              Adicionar widget
            </Button>
          </>
        }
      />

      {dashboard.widgets.length === 0 ? (
        <Card style={{ margin: "24px 28px" }}>
          <EmptyState
            icon={<LayoutGrid size={18} />}
            title="Este dashboard ainda não tem widgets"
            description="Adicione um widget e conecte uma fonte de dados para começar a visualizar."
            action={
              <Button onClick={() => setEditingWidget("new")}>
                <Plus size={15} />
                Adicionar widget
              </Button>
            }
          />
        </Card>
      ) : (
        <DashboardGrid
          widgets={dashboard.widgets}
          layout={dashboard.layout}
          dataSource={dashboard.dataSource}
          onLayoutChange={updateLayout}
          onEditWidget={(widget) => setEditingWidget(widget)}
          onDuplicateWidget={duplicateWidget}
          onRemoveWidget={setPendingRemoveId}
        />
      )}

      {isDataSourceOpen && (
        <DataSourceModal
          onSelect={(source) => {
            setDataSource(source);
            setIsDataSourceOpen(false);
            showToast("Fonte de dados atualizada", "success");
          }}
          onClose={() => setIsDataSourceOpen(false)}
        />
      )}

      {editingWidget && (
        <WidgetSettingsPanel
          dataSource={dashboard.dataSource}
          initialWidget={editingWidget === "new" ? undefined : editingWidget}
          onSave={handleSaveWidget}
          onClose={() => setEditingWidget(null)}
        />
      )}

      {pendingRemoveId && (
        <ConfirmDialog
          title="Remover widget"
          message="Este widget será removido do dashboard. Essa ação não pode ser desfeita."
          confirmLabel="Remover"
          danger
          onConfirm={handleConfirmRemove}
          onCancel={() => setPendingRemoveId(null)}
        />
      )}
    </>
  );
}
