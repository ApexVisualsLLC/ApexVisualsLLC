import FaqList from "@/components/FaqList";
import { generalFaqs } from "@/lib/faqs";

/* The general FAQ shown on /services. Content lives in src/lib/faqs.ts. */
export default function Faq() {
  return <FaqList items={generalFaqs} />;
}
