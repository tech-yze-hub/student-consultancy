import { siteConfig } from "@/config/site";

export function SocialLinks() {
  return (
    <ul className="flex flex-wrap gap-4">
      {siteConfig.social.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block py-2 underline underline-offset-4"
          >
            {s.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
