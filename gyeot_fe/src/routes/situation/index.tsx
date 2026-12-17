import { createFileRoute } from "@tanstack/react-router";

import SituationPage from "@/pages/situation/situation-page";

export const Route = createFileRoute("/situation/")({
  component: SituationPage,
});
