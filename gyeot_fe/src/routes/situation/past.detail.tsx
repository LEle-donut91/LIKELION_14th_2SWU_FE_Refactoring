import { createFileRoute } from "@tanstack/react-router";

import PastSituationDetailPage from "@/pages/situation/past-situation-detail-page";

export const Route = createFileRoute("/situation/past/detail")({
  component: PastSituationDetailPage,
});
