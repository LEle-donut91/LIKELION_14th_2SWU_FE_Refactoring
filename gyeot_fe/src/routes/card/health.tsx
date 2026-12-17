import { createFileRoute } from "@tanstack/react-router";

import CardHealthPage from "@/pages/card/card-health-page";

export const Route = createFileRoute("/card/health")({
  component: CardHealthPage,
});
