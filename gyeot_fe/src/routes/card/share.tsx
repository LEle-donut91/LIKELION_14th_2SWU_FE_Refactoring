import { createFileRoute } from "@tanstack/react-router";

import CardSharePage from "@/pages/card/card-share-page";

export const Route = createFileRoute("/card/share")({
  component: CardSharePage,
});
