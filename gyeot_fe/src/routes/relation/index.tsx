import { createFileRoute } from "@tanstack/react-router";

import RelationPage from "@/pages/relation/relation-page";

export const Route = createFileRoute("/relation/")({
  component: RelationPage,
});
