import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { DashboardPage } from "@/pages/Dashboard";
import { SitesPage, AlarmsPage, GenericPage } from "@/pages/FleetPages";
import { SiteDetailRoute } from "@/pages/SiteDetailRoute";
import { ASSETS } from "@/data/fleet";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/commercial" replace />} />
        <Route path="/commercial" element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="sites" element={<SitesPage />} />
          <Route path="sites/:siteId" element={<SiteDetailRoute />} />
          <Route path="alarms" element={<AlarmsPage />} />
          <Route
            path="diagnostics"
            element={
              <GenericPage title="Remote diagnostics queue">
                <ul className="space-y-2 text-sm">
                  {ASSETS.filter((a) => a.status === "fault" || a.status === "warning").map(
                    (a) => (
                      <li
                        key={a.id}
                        className="flex items-center justify-between border-b border-border py-2"
                      >
                        <span>{a.name}</span>
                        <span className="text-xs text-primary">Run diagnostics →</span>
                      </li>
                    )
                  )}
                </ul>
              </GenericPage>
            }
          />
          <Route path="energy" element={<GenericPage title="Energy management" />} />
          <Route path="maintenance" element={<GenericPage title="Scheduled maintenance" />} />
          <Route path="bms" element={<GenericPage title="BMS integration status" />} />
          <Route path="settings" element={<GenericPage title="System settings" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
