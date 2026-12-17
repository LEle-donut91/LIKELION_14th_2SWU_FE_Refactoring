import { createFileRoute } from "@tanstack/react-router";

import CardBasicPage from "@/pages/card/card-basic-page";

export const Route = createFileRoute("/card/basic")({
  component: CardBasicPage,
});
