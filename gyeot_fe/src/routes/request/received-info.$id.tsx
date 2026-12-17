import { createFileRoute } from "@tanstack/react-router";

import ReceivedInfoPage from "@/pages/request/received-info-page";

export const Route = createFileRoute("/request/received-info/$id")({
  component: ReceivedInfoPage,
});
