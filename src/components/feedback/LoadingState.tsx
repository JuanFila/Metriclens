import styled, { keyframes } from "styled-components";

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

const Spinner = styled.div`
  width: 22px;
  height: 22px;
  border: 2.5px solid ${({ theme }) => theme.colors.border};
  border-top-color: ${({ theme }) => theme.colors.accent};
  border-radius: 50%;
  animation: ${spin} 0.7s linear infinite;
`;

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 40px 20px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 13px;
`;

export function LoadingState({ label = "Carregando..." }: { label?: string }) {
  return (
    <Wrapper>
      <Spinner />
      {label}
    </Wrapper>
  );
}

const shimmer = keyframes`
  0% { background-position: -200px 0; }
  100% { background-position: 200px 0; }
`;

export const Skeleton = styled.div<{ $height?: string; $width?: string }>`
  height: ${({ $height }) => $height ?? "16px"};
  width: ${({ $width }) => $width ?? "100%"};
  border-radius: ${({ theme }) => theme.radius.sm};
  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.surfaceMuted} 25%,
    ${({ theme }) => theme.colors.border} 37%,
    ${({ theme }) => theme.colors.surfaceMuted} 63%
  );
  background-size: 400px 100%;
  animation: ${shimmer} 1.4s ease infinite;
`;
