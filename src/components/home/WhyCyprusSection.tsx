import { BookOpen, Briefcase, GraduationCap, Sun, Users, Wallet } from "lucide-react";
import { Section } from "@/components/shared/Layout";
import { whyCyprus } from "@/data/content";

const icons = {
  graduation: GraduationCap,
  wallet: Wallet,
  book: BookOpen,
  sun: Sun,
  users: Users,
  briefcase: Briefcase,
};

export function WhyCyprusSection() {
  return (
    <Section title="Why study in Cyprus?">
      <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {whyCyprus.map((item) => {
          const Icon = icons[item.icon];
          return (
            <li key={item.title} className="border-t-2 border-primary pt-4">
              <Icon aria-hidden="true" className="text-accent" />
              <h3 className="mt-3 text-xl">{item.title}</h3>
              <p className="mt-1 text-muted">{item.text}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
