import { createFileRoute } from "@tanstack/react-router";

import ReverseInvitePage from "@/pages/relation/reverse-invite-page";

export const Route = createFileRoute("/relation/reverse-invite")({
  component: ReverseInvitePage,
});
