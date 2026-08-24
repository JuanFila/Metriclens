import { LayoutGrid, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import styled from "styled-components";
import { Header } from "../../components/layout/Header";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { DashboardCard } from "../../components/dashboard/DashboardCard";
import { CreateDashboardModal } from "../../components/dashboard/CreateDashboardModal";
import { ConfirmDialog } from "../../components/feedback/ConfirmDialog";
import { EmptyState } from "../../components/feedback/EmptyState";
import { LoadingState } from "../../components/feedback/LoadingState";
import { useDashboards } from "../../contexts/DashboardsContext";
import { useToast } from "../../contexts/ToastContext";

const Wrapper = styled.div`
  padding: 24px 28px 40px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 14px;
`;

export function DashboardList() {
  const { summaries, isLoading, createDashboard, deleteDashboard } = useDashboards();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  function handleCreate(name: string, description?: string) {
    const dashboard = createDashboard(name, description);
    setIsCreateOpen(false);
    showToast("Dashboard criado com sucesso", "success");
    navigate(`/dashboard/${dashboard.id}`);
  }

  function handleConfirmDelete() {
    if (!pendingDeleteId) return;
    deleteDashboard(pendingDeleteId);
    setPendingDeleteId(null);
    showToast("Dashboard excluído", "success");
  }

  return (
    <>
      <Header
        title="Dashboards"
        subtitle={`${summaries.length} ${summaries.length === 1 ? "dashboard" : "dashboards"}`}
        actions={
          <Button onClick={() => setIsCreateOpen(true)}>
            <Plus size={16} />
            Novo dashboard
          </Button>
        }
      />
      <Wrapper>
        {isLoading ? (
          <LoadingState label="Carregando dashboards..." />
        ) : summaries.length === 0 ? (
          <Card>
            <EmptyState
              icon={<LayoutGrid size={18} />}
              title="Nenhum dashboard ainda"
              description="Crie seu primeiro dashboard para começar a visualizar seus dados."
              action={
                <Button onClick={() => setIsCreateOpen(true)}>
                  <Plus size={16} />
                  Criar dashboard
                </Button>
              }
            />
          </Card>
        ) : (
          <Grid>
            {summaries.map((summary) => (
              <DashboardCard
                key={summary.id}
                summary={summary}
                onDelete={setPendingDeleteId}
                onShare={(id) => navigate(`/dashboard/${id}`)}
              />
            ))}
          </Grid>
        )}
      </Wrapper>

      {isCreateOpen && (
        <CreateDashboardModal onCreate={handleCreate} onClose={() => setIsCreateOpen(false)} />
      )}

      {pendingDeleteId && (
        <ConfirmDialog
          title="Excluir dashboard"
          message="Essa ação não pode ser desfeita. Todos os widgets e configurações serão perdidos."
          confirmLabel="Excluir"
          danger
          onConfirm={handleConfirmDelete}
          onCancel={() => setPendingDeleteId(null)}
        />
      )}
    </>
  );
}
