import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "styled-components";
import { theme } from "./styles/theme";
import { GlobalStyle } from "./styles/GlobalStyle";
import { DashboardsProvider } from "./contexts/DashboardsContext";
import { ToastProvider } from "./contexts/ToastContext";
import { AppRoutes } from "./routes/AppRoutes";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <ToastProvider>
        <DashboardsProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </DashboardsProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
