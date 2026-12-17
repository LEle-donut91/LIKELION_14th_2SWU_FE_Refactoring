import { createFileRoute } from "@tanstack/react-router";

import GuardianRequestPage from "@/pages/relation/guardian-request-page";

export const Route = createFileRoute("/relation/guardian-request")({
  component: GuardianRequestPage,
});
