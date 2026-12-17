import { createFileRoute } from "@tanstack/react-router";

import AssigneeReconfirmPage from "@/pages/request/assignee-reconfirm-page";

export const Route = createFileRoute("/request/assignee-reconfirm/$id")({
  component: AssigneeReconfirmPage,
});
