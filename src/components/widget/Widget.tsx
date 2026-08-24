import styled from "styled-components";
import type { Widget as WidgetModel } from "../../types/widget";
import type { DataSource } from "../../types/dataSource";
import { Card } from "../ui/Card";
import { WidgetHeader } from "./WidgetHeader";
import { ChartContainer } from "./ChartContainer";

const Wrapper = styled(Card)`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
`;

const Content = styled.div`
  flex: 1;
  padding: 12px 14px;
  min-height: 0;
`;

interface WidgetProps {
  widget: WidgetModel;
  dataSource: DataSource | null;
  onEdit: () => void;
  onDuplicate: () => void;
  onRemove: () => void;
  readOnly?: boolean;
}

export function Widget({ widget, dataSource, onEdit, onDuplicate, onRemove, readOnly }: WidgetProps) {
  return (
    <Wrapper>
      <WidgetHeader
        title={widget.title}
        onEdit={onEdit}
        onDuplicate={onDuplicate}
        onRemove={onRemove}
        readOnly={readOnly}
      />
      <Content>
        <ChartContainer widget={widget} dataSource={dataSource} />
      </Content>
    </Wrapper>
  );
}
