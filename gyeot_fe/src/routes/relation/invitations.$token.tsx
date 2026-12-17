import { createFileRoute } from "@tanstack/react-router";

import InvitationEntryPage from "@/pages/relation/invitation-entry-page";

export const Route = createFileRoute("/relation/invitations/$token")({
  component: InvitationEntryPage,
});
