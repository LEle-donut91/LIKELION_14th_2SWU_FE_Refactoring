import { createFileRoute } from "@tanstack/react-router";

import AskAgainPage from "@/pages/request/ask-again-page";

export const Route = createFileRoute("/request/ask-again/$id")({
  component: AskAgainPage,
});
