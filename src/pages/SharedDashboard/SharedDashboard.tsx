import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Eye, LinkIcon } from "lucide-react";
import styled from "styled-components";
import { Header } from "../../components/layout/Header";
import { EmptyState } from "../../components/feedback/EmptyState";
import { LoadingState } from "../../components/feedback/LoadingState";
import { DashboardGrid } from "../../components/dashboard/DashboardGrid";
import { getSharedDashboard } from "../../services/storage/shareStorage";
import type { SharedDashboard as SharedDashboardModel } from "../../types/dashboard";

const Banner = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 28px;
  background: ${({ theme }) => theme.colors.accentSoft};
  color: ${({ theme }) => theme.colors.accentText};
  font-size: 13px;
  font-weight: 600;
`;

export function SharedDashboard() {
  const { shareId } = useParams<{ shareId: string }>();
  const [shared, setShared] = useState<SharedDashboardModel | null | undefined>(undefined);

  useEffect(() => {
    if (!shareId) return;
    setShared(getSharedDashboard(shareId));
  }, [shareId]);

  if (shared === undefined) {
    return <LoadingState label="Carregando dashboard compartilhado..." />;
  }

  if (shared === null) {
    return (
      <EmptyState
        icon={<LinkIcon size={20} />}
        title="Link inválido ou expirado"
        description="Este link de compartilhamento não existe mais ou nunca foi gerado neste navegador."
      />
    );
  }

  const { dashboard } = shared;

  return (
    <>
      <Header title={dashboard.name} subtitle={dashboard.description} />
      <Banner>
        <Eye size={14} />
        Modo somente leitura — este é um dashboard compartilhado
      </Banner>
      {dashboard.widgets.length === 0 ? (
        <EmptyState
          icon={<Eye size={18} />}
          title="Este dashboard está vazio"
          description="O criador ainda não adicionou widgets a este dashboard."
        />
      ) : (
        <DashboardGrid
          widgets={dashboard.widgets}
          layout={dashboard.layout}
          dataSource={dashboard.dataSource}
          onLayoutChange={() => undefined}
          onEditWidget={() => undefined}
          onDuplicateWidget={() => undefined}
          onRemoveWidget={() => undefined}
          readOnly
        />
      )}
    </>
  );
}
