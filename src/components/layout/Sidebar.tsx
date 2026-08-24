import { LayoutGrid, LineChart } from "lucide-react";
import { NavLink } from "react-router-dom";
import styled from "styled-components";

const Wrapper = styled.aside`
  width: 220px;
  flex-shrink: 0;
  background: ${({ theme }) => theme.colors.surface};
  border-right: 1px solid ${({ theme }) => theme.colors.border};
  padding: 20px 12px;
  display: flex;
  flex-direction: column;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: none;
  }
`;

const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 8px;
  margin-bottom: 28px;
`;

const BrandMark = styled.div`
  width: 26px;
  height: 26px;
  border-radius: 7px;
  background: ${({ theme }) => theme.colors.accent};
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
`;

const BrandName = styled.span`
  font-family: ${({ theme }) => theme.font.display};
  font-weight: 800;
  font-size: 15px;
`;

const NavItem = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 10px;
  border-radius: ${({ theme }) => theme.radius.sm};
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textMuted};

  &:hover {
    background: ${({ theme }) => theme.colors.surfaceMuted};
    color: ${({ theme }) => theme.colors.text};
  }

  &.active {
    background: ${({ theme }) => theme.colors.accentSoft};
    color: ${({ theme }) => theme.colors.accentText};
  }
`;

export function Sidebar() {
  return (
    <Wrapper>
      <Brand>
        <BrandMark>
          <LineChart size={15} />
        </BrandMark>
        <BrandName>MetricLens</BrandName>
      </Brand>
      <NavItem to="/" end>
        <LayoutGrid size={16} />
        Início
      </NavItem>
      <NavItem to="/dashboards">
        <LineChart size={16} />
        Dashboards
      </NavItem>
    </Wrapper>
  );
}
