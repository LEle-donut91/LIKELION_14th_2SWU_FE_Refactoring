import { createFileRoute } from "@tanstack/react-router";

import AcquaintanceInvitePage from "@/pages/relation/acquaintance-invite-page";

export const Route = createFileRoute("/relation/acquaintance-invite")({
  component: AcquaintanceInvitePage,
});
