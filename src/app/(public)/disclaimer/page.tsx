import { LegalPage } from "@/components/shared/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Disclaimer", "Disclaimer for this website.", "/disclaimer");

export default function Page() {
  return (
    <LegalPage
      title="Disclaimer"
      sections={[
        [
          "Financial figures",
          "All fees, living costs, scholarships and exchange rates are demonstration estimates, not offers.",
        ],
        [
          "Admission and visas",
          "No admission, scholarship, visa, job or immigration outcome is guaranteed.",
        ],
        [
          "No affiliation claimed",
          "Naming a university does not mean we are its partner or representative.",
        ],
        [
          "Verify before acting",
          "Confirm every requirement with the university and the relevant official authority.",
        ],
      ]}
    />
  );
}
