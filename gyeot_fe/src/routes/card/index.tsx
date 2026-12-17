import { createFileRoute } from "@tanstack/react-router";

import CardPage from "@/pages/card/card-page";

export const Route = createFileRoute("/card/")({
  component: CardPage,
});
