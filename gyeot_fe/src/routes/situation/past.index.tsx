import { createFileRoute } from "@tanstack/react-router";

import PastSituationPage from "@/pages/situation/past-situation-page";

export const Route = createFileRoute("/situation/past/")({
  component: PastSituationPage,
});
