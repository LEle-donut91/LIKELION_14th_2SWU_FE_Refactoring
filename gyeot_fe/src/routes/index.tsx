import { createFileRoute } from "@tanstack/react-router";

import StartPage from "@/pages/relation/start-page";

export const Route = createFileRoute("/")({
  component: StartPage,
});
