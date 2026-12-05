import { createFileRoute } from "@tanstack/react-router";
import FaqsPage from "@/pages/Faqs";

export const Route = createFileRoute("/faqs")({
  head: () => ({
    meta: [
      { title: "Frequently Asked Questions — ObrixCloud" },
      {
        name: "description",
        content: "Quick answers about servers, billing, DDoS mitigation, network performance, and your ObrixCloud account.",
      },
    ],
  }),
  component: FaqsPage,
});
