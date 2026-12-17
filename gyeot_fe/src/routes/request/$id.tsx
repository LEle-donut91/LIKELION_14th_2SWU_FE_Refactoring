import { createFileRoute } from "@tanstack/react-router";

import RequestPage from "@/pages/request/request-page";

export const Route = createFileRoute("/request/$id")({
  component: RequestPage,
});
