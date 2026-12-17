import { createFileRoute } from "@tanstack/react-router";

import RequestEditFormPage from "@/pages/request/request-edit-form-page";

export const Route = createFileRoute("/request/edit-form/$id")({
  component: RequestEditFormPage,
});
