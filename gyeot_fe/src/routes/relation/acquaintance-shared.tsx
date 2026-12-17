import { createFileRoute } from "@tanstack/react-router";

import AcquaintanceSharedPage from "@/pages/relation/acquaintance-shared-page";

export const Route = createFileRoute("/relation/acquaintance-shared")({
  component: AcquaintanceSharedPage,
});
