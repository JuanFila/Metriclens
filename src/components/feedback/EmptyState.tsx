import type { ReactNode } from "react";
import styled from "styled-components";

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 48px 24px;
  gap: 6px;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const IconWrapper = styled.div<{ $variant: "default" | "error" }>`
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme, $variant }) =>
    $variant === "error" ? theme.colors.dangerSoft : theme.colors.surfaceMuted};
  color: ${({ theme, $variant }) =>
    $variant === "error" ? theme.colors.danger : theme.colors.textMuted};
  margin-bottom: 8px;
`;

const Title = styled.h4`
  font-size: 15px;
  color: ${({ theme }) => theme.colors.text};
`;

const Description = styled.p`
  font-size: 13px;
  max-width: 320px;
`;

const Actions = styled.div`
  margin-top: 14px;
`;

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  variant?: "default" | "error";
}

export function EmptyState({ icon, title, description, action, variant = "default" }: EmptyStateProps) {
  return (
    <Wrapper>
      {icon && <IconWrapper $variant={variant}>{icon}</IconWrapper>}
      <Title>{title}</Title>
      {description && <Description>{description}</Description>}
      {action && <Actions>{action}</Actions>}
    </Wrapper>
  );
}
