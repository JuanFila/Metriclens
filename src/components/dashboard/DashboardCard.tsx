import { LayoutGrid, MoreVertical, Pencil, Share2, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import type { DashboardSummary } from "../../types/dashboard";
import { Card } from "../ui/Card";
import { Dropdown } from "../ui/Dropdown";
import { IconButton } from "../ui/IconButton";
import { formatRelativeDate } from "../../utils/formatters";

const Wrapper = styled(Card)`
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  cursor: pointer;
  transition: box-shadow 0.15s ease, transform 0.15s ease;

  &:hover {
    box-shadow: ${({ theme }) => theme.shadow.md};
    transform: translateY(-1px);
  }
`;

const TopRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
`;

const Name = styled.h3`
  font-size: 15px;
  font-weight: 700;
`;

const Description = styled.p`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.4;
`;

const MetaRow = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textFaint};
  margin-top: auto;
`;

const MetaItem = styled.span`
  display: flex;
  align-items: center;
  gap: 5px;
`;

interface DashboardCardProps {
  summary: DashboardSummary;
  onDelete: (id: string) => void;
  onShare: (id: string) => void;
}

export function DashboardCard({ summary, onDelete, onShare }: DashboardCardProps) {
  const navigate = useNavigate();

  return (
    <Wrapper onClick={() => navigate(`/dashboard/${summary.id}`)}>
      <TopRow>
        <Name>{summary.name}</Name>
        <div onClick={(event) => event.stopPropagation()}>
          <Dropdown
            trigger={
              <IconButton aria-label="Mais opções">
                <MoreVertical size={16} />
              </IconButton>
            }
            items={[
              {
                label: "Editar",
                icon: <Pencil size={14} />,
                onClick: () => navigate(`/dashboard/${summary.id}`),
              },
              {
                label: "Compartilhar",
                icon: <Share2 size={14} />,
                onClick: () => onShare(summary.id),
              },
              {
                label: "Excluir",
                icon: <Trash2 size={14} />,
                danger: true,
                onClick: () => onDelete(summary.id),
              },
            ]}
          />
        </div>
      </TopRow>
      {summary.description && <Description>{summary.description}</Description>}
      <MetaRow>
        <MetaItem>
          <LayoutGrid size={13} />
          {summary.widgetCount} {summary.widgetCount === 1 ? "widget" : "widgets"}
        </MetaItem>
        <MetaItem>Atualizado {formatRelativeDate(summary.updatedAt)}</MetaItem>
      </MetaRow>
    </Wrapper>
  );
}
