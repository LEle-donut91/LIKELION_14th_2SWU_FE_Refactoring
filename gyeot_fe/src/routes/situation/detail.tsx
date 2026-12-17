import { createFileRoute } from "@tanstack/react-router";

import SituationDetailPage from "@/pages/situation/situation-detail-page";

export const Route = createFileRoute("/situation/detail")({
  component: SituationDetailPage,
});
