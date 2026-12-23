import { Section } from "@/components/shared/Layout";
import { Timeline } from "@/components/shared/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { processSteps } from "@/data/content";

export function ApplicationTimeline() {
  return (
    <Section
      className="bg-surface"
      title="From first talk to departure"
      action={
        <ButtonLink href="/application-process" variant="secondary">
          See the full process
        </ButtonLink>
      }
    >
      <Timeline steps={processSteps} />
    </Section>
  );
}
