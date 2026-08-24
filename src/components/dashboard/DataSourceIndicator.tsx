import { Database, RefreshCw } from "lucide-react";
import styled from "styled-components";
import type { DataSource } from "../../types/dataSource";

const Wrapper = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 12px;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textMuted};

  &:hover {
    background: ${({ theme }) => theme.colors.surfaceMuted};
  }
`;

const Label = styled.span`
  color: ${({ theme }) => theme.colors.text};
  font-weight: 600;
`;

interface DataSourceIndicatorProps {
  dataSource: DataSource | null;
  onClick: () => void;
}

export function DataSourceIndicator({ dataSource, onClick }: DataSourceIndicatorProps) {
  const label = !dataSource
    ? "Nenhuma fonte de dados"
    : dataSource.type === "csv"
    ? dataSource.fileName
    : dataSource.label;

  return (
    <Wrapper onClick={onClick}>
      {dataSource ? <RefreshCw size={14} /> : <Database size={14} />}
      <Label>{label}</Label>
    </Wrapper>
  );
}
