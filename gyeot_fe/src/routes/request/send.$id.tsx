import { createFileRoute } from "@tanstack/react-router";

import RequestSendPage from "@/pages/request/request-send-page";

export const Route = createFileRoute("/request/send/$id")({
  component: RequestSendPage,
});
