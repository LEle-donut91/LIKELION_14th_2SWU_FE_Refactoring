import { createFileRoute } from "@tanstack/react-router";

import ReceivedGuardianPage from "@/pages/relation/received-guardian-page";

export const Route = createFileRoute("/relation/received-guardian")({
  component: ReceivedGuardianPage,
});
