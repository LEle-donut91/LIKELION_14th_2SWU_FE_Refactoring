import { createFileRoute } from "@tanstack/react-router";

import RelationReleasePage from "@/pages/relation/relation-release-page";

export const Route = createFileRoute("/relation/release")({
  component: RelationReleasePage,
});
