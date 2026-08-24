import { Outlet } from "react-router-dom";
import styled from "styled-components";
import { Sidebar } from "../components/layout/Sidebar";
import { ToastViewport } from "../components/feedback/ToastViewport";

const Wrapper = styled.div`
  display: flex;
  height: 100vh;
`;

const Content = styled.main`
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`;

export function AppLayout() {
  return (
    <Wrapper>
      <Sidebar />
      <Content>
        <Outlet />
      </Content>
      <ToastViewport />
    </Wrapper>
  );
}
