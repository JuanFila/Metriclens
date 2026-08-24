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
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const StatsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 14px;
`;

const StatCard = styled(Card)`
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const StatLabel = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const StatValue = styled.span`
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 24px;
  font-weight: 600;
`;

const SectionTitle = styled.h2`
  font-size: 15px;
  font-weight: 700;
  margin-bottom: 14px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 14px;
`;

export function Home() {
  const { summaries, isLoading, createDashboard, deleteDashboard } = useDashboards();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const recent = summaries.slice(0, 6);
  const totalWidgets = summaries.reduce((sum, item) => sum + item.widgetCount, 0);

  function handleCreate(name: string, description?: string) {
    const dashboard = createDashboard(name, description);
    setIsCreateOpen(false);
    showToast("Dashboard criado com sucesso", "success");
    navigate(`/dashboard/${dashboard.id}`);
  }

  function handleShare(id: string) {
    navigate(`/dashboard/${id}`);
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
        title="Início"
        subtitle="Resumo dos seus dashboards"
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
        ) : (
          <>
            <StatsRow>
              <StatCard>
                <StatLabel>Dashboards criados</StatLabel>
                <StatValue>{summaries.length}</StatValue>
              </StatCard>
              <StatCard>
                <StatLabel>Widgets no total</StatLabel>
                <StatValue>{totalWidgets}</StatValue>
              </StatCard>
            </StatsRow>

            <div>
              <SectionTitle>Dashboards recentes</SectionTitle>
              {recent.length === 0 ? (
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
                  {recent.map((summary) => (
                    <DashboardCard
                      key={summary.id}
                      summary={summary}
                      onDelete={setPendingDeleteId}
                      onShare={handleShare}
                    />
                  ))}
                </Grid>
              )}
            </div>
          </>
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
