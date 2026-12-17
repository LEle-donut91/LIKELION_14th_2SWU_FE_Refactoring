import { createFileRoute } from "@tanstack/react-router";

import RequestEditCheckPage from "@/pages/request/request-edit-check-page";

export const Route = createFileRoute("/request/edit-check/$id")({
  component: RequestEditCheckPage,
});
