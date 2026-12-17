import { createFileRoute } from "@tanstack/react-router";

import RequestDetailPage from "@/pages/request/request-detail-page";

export const Route = createFileRoute("/request/detail/$id")({
  component: RequestDetailPage,
});
