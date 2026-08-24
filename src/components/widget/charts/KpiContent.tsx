import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import styled from "styled-components";
import type { WidgetData } from "../../../types/widget";
import { formatNumber, formatPercent } from "../../../utils/formatters";

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 100%;
  gap: 8px;
`;

const Value = styled.span`
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 30px;
  font-weight: 600;
  letter-spacing: -0.02em;
`;

const Variation = styled.span<{ $positive: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  width: fit-content;
  font-size: 12px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 999px;
  color: ${({ theme, $positive }) => ($positive ? theme.colors.positive : theme.colors.negative)};
  background: ${({ theme, $positive }) =>
    $positive ? theme.colors.accentSoft : theme.colors.dangerSoft};
`;

export function KpiContent({ data }: { data: WidgetData }) {
  const [total = 0, variation = 0] = data.values;
  const isPositive = variation >= 0;

  return (
    <Wrapper>
      <Value>{formatNumber(total)}</Value>
      <Variation $positive={isPositive}>
        {isPositive ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
        {formatPercent(variation)}
      </Variation>
    </Wrapper>
  );
}
