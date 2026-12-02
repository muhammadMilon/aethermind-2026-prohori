import { ui } from "@/data/mock";
import { PageHeader } from "@/components/PageHeader";

export default function NotFound() {
  return <PageHeader title={ui.message.notFound} backHref="/" backLabel={ui.message.back} />;
}
