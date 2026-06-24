import { useParams } from "react-router-dom";
import { SiteDetailPage } from "./SiteDetail";

export function SiteDetailRoute() {
  return <SiteDetailPage section="layout" onSectionChange={() => {}} />;
}
