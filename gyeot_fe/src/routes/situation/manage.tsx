import { createFileRoute } from "@tanstack/react-router";

import SituationManagePage from "@/pages/situation/situation-manage-page";

export const Route = createFileRoute("/situation/manage")({
  component: SituationManagePage,
});
