import { createFileRoute } from "@tanstack/react-router";

import CardLifePage from "@/pages/card/card-life-page";

export const Route = createFileRoute("/card/life")({
  component: CardLifePage,
});
