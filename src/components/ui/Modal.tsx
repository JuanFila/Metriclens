import { X } from "lucide-react";
import type { ReactNode } from "react";
import styled from "styled-components";

interface ModalProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
  width?: string;
}

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(16, 20, 30, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  z-index: 100;
`;

const Panel = styled.div<{ $width?: string }>`
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.lg};
  width: 100%;
  max-width: ${({ $width }) => $width ?? "480px"};
  max-height: 88vh;
  display: flex;
  flex-direction: column;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 20px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const Title = styled.h3`
  font-size: 16px;
  font-weight: 700;
`;

const CloseButton = styled.button`
  display: flex;
  color: ${({ theme }) => theme.colors.textMuted};
  padding: 4px;
  border-radius: ${({ theme }) => theme.radius.sm};

  &:hover {
    background: ${({ theme }) => theme.colors.surfaceMuted};
  }
`;

const Body = styled.div`
  padding: 20px;
  overflow-y: auto;
`;

const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 16px 20px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

export function Modal({ title, onClose, children, footer, width }: ModalProps) {
  return (
    <Overlay onMouseDown={onClose}>
      <Panel $width={width} onMouseDown={(event) => event.stopPropagation()}>
        <Header>
          <Title>{title}</Title>
          <CloseButton onClick={onClose} aria-label="Fechar">
            <X size={18} />
          </CloseButton>
        </Header>
        <Body>{children}</Body>
        {footer && <Footer>{footer}</Footer>}
      </Panel>
    </Overlay>
  );
}
