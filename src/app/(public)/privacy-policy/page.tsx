import { LegalPage } from "@/components/shared/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Privacy policy",
  "Privacy policy for this website.",
  "/privacy-policy",
);

export default function Page() {
  return (
    <LegalPage
      title="Privacy policy"
      sections={[
        [
          "Current demo",
          "The consultation and contact forms check your entries in the browser. They do not send or store them.",
        ],
        [
          "What a live service would collect",
          "Name, contact details, academic background, study preferences and your message, used only to answer your inquiry.",
        ],
        [
          "Consent and sharing",
          "Details should be shared with a university only with your permission.",
        ],
        [
          "Retention",
          "Set and publish a retention period before collecting data, and delete inquiries once it ends.",
        ],
        ["Your choices", "You should be able to ask to see, correct or delete your information."],
        [
          "Third parties",
          "Playing a video or using a share link contacts that provider, which applies its own policy.",
        ],
      ]}
    />
  );
}
