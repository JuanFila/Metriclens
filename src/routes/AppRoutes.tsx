import { Route, Routes } from "react-router-dom";
import { AppLayout } from "../layouts/AppLayout";
import { Home } from "../pages/Home/Home";
import { DashboardList } from "../pages/DashboardList/DashboardList";
import { DashboardEditor } from "../pages/DashboardEditor/DashboardEditor";
import { SharedDashboard } from "../pages/SharedDashboard/SharedDashboard";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/dashboards" element={<DashboardList />} />
        <Route path="/dashboard/:id" element={<DashboardEditor />} />
      </Route>
      <Route path="/share/:shareId" element={<SharedDashboard />} />
    </Routes>
  );
}
