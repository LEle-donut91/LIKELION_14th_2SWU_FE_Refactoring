import { createFileRoute } from "@tanstack/react-router";

import ReceivedInvitePage from "@/pages/relation/received-invite-page";

export const Route = createFileRoute("/relation/received-invite")({
  component: ReceivedInvitePage,
});
