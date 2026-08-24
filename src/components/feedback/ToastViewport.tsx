import { CheckCircle2, Info, X, XCircle } from "lucide-react";
import styled from "styled-components";
import { useToast } from "../../contexts/ToastContext";

const Viewport = styled.div`
  position: fixed;
  bottom: 20px;
  right: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 200;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    left: 20px;
    right: 20px;
  }
`;

const ToastItem = styled.div<{ $variant: "success" | "error" | "info" }>`
  display: flex;
  align-items: center;
  gap: 10px;
  background: ${({ theme }) => theme.colors.text};
  color: #fff;
  padding: 12px 14px;
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: ${({ theme }) => theme.shadow.lg};
  font-size: 13px;
  min-width: 240px;

  svg {
    color: ${({ theme, $variant }) =>
      $variant === "success"
        ? theme.colors.positive
        : $variant === "error"
        ? "#F08080"
        : theme.colors.textFaint};
    flex-shrink: 0;
  }
`;

const DismissButton = styled.button`
  margin-left: auto;
  color: rgba(255, 255, 255, 0.6);
  display: flex;

  &:hover {
    color: #fff;
  }
`;

const icons = {
  success: CheckCircle2,
  error: XCircle,
  info: Info,
};

export function ToastViewport() {
  const { toasts, dismissToast } = useToast();

  return (
    <Viewport>
      {toasts.map((toast) => {
        const Icon = icons[toast.variant];
        return (
          <ToastItem key={toast.id} $variant={toast.variant}>
            <Icon size={16} />
            {toast.message}
            <DismissButton onClick={() => dismissToast(toast.id)} aria-label="Fechar">
              <X size={14} />
            </DismissButton>
          </ToastItem>
        );
      })}
    </Viewport>
  );
}
