import { createFileRoute } from "@tanstack/react-router";

import SituationCreatePage from "@/pages/situation/situation-create-page";

export const Route = createFileRoute("/situation/create")({
  component: SituationCreatePage,
});
