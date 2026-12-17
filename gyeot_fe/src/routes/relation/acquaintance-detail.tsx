import { createFileRoute } from "@tanstack/react-router";

import AcquaintanceDetailPage from "@/pages/relation/acquaintance-detail-page";

export const Route = createFileRoute("/relation/acquaintance-detail")({
  component: AcquaintanceDetailPage,
});
