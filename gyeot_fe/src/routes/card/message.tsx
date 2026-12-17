import { createFileRoute } from "@tanstack/react-router";

import CardMessagePage from "@/pages/card/card-message-page";

export const Route = createFileRoute("/card/message")({
  component: CardMessagePage,
});
