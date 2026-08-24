import { Copy, MoreVertical, Pencil, Trash2 } from "lucide-react";
import styled from "styled-components";
import { Dropdown } from "../ui/Dropdown";
import { IconButton } from "../ui/IconButton";

const Wrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const Title = styled.h4`
  font-size: 13px;
  font-weight: 700;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

interface WidgetHeaderProps {
  title: string;
  onEdit: () => void;
  onDuplicate: () => void;
  onRemove: () => void;
  readOnly?: boolean;
}

export function WidgetHeader({ title, onEdit, onDuplicate, onRemove, readOnly }: WidgetHeaderProps) {
  return (
    <Wrapper>
      <Title>{title}</Title>
      {!readOnly && (
        <Dropdown
          trigger={
            <IconButton aria-label="Ações do widget">
              <MoreVertical size={15} />
            </IconButton>
          }
          items={[
            { label: "Editar", icon: <Pencil size={14} />, onClick: onEdit },
            { label: "Duplicar", icon: <Copy size={14} />, onClick: onDuplicate },
            { label: "Remover", icon: <Trash2 size={14} />, danger: true, onClick: onRemove },
          ]}
        />
      )}
    </Wrapper>
  );
}
