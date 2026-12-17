import { createFileRoute } from "@tanstack/react-router";

import InfoPreviewPage from "@/pages/request/info-preview-page";

export const Route = createFileRoute("/request/info-preview/$id")({
  component: InfoPreviewPage,
});
