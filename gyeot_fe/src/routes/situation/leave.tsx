import { createFileRoute } from "@tanstack/react-router";

import SituationLeavePage from "@/pages/situation/situation-leave-page";

export const Route = createFileRoute("/situation/leave")({
  component: SituationLeavePage,
});
