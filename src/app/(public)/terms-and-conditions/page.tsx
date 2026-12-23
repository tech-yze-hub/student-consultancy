import { LegalPage } from "@/components/shared/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Terms and conditions",
  "Terms and conditions for this website.",
  "/terms-and-conditions",
);

export default function Page() {
  return (
    <LegalPage
      title="Terms and conditions"
      sections={[
        ["Information only", "Website content is general information and may be out of date."],
        [
          "Our role",
          "We provide guidance. Universities and authorities make admission and visa decisions.",
        ],
        [
          "Fees and refunds",
          "Agree the service charge, what it covers and the refund rules in writing before paying.",
        ],
        ["Your responsibility", "Provide genuine and complete documents and check deadlines."],
      ]}
    />
  );
}
