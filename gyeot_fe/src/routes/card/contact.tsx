import { createFileRoute } from "@tanstack/react-router";

import CardContactPage from "@/pages/card/card-contact-page";

export const Route = createFileRoute("/card/contact")({
  component: CardContactPage,
});
