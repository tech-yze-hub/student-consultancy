import { Directory } from "@/components/shared/Directory";
import { feeOptions, toOptions } from "@/components/shared/FilterForm";
import { PageHeading } from "@/components/shared/PageHeading";
import { Pagination } from "@/components/shared/Pagination";
import { DemoNotice, EmptyState } from "@/components/shared/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { UniversityCard } from "@/components/universities/UniversityCard";
import { universityRepository } from "@/lib/repositories";
import { filterUniversities } from "@/lib/repositories/filters";
import { pageMetadata } from "@/lib/seo";
import { paginate, param, type SearchParams } from "@/lib/utils";

export const metadata = pageMetadata(
  "Universities in Cyprus",
  "Search universities in Cyprus by city, study level, subject, fee and intake.",
  "/universities",
);

export default async function UniversitiesPage({ searchParams }: { searchParams: SearchParams }) {
  const raw = await searchParams;
  const values = Object.fromEntries(
    ["q", "city", "level", "category", "maxFee", "intake", "sort"].map((k) => [k, param(raw[k])]),
  );
  const all = await universityRepository.list();
  const matches = filterUniversities(all, values);
  const { items, page, pageCount, total } = paginate(matches, Number(param(raw.page)), 6);
  const fields = [
    { name: "q", label: "University name", type: "search" as const },
    { name: "city", label: "City", options: toOptions(all.map((u) => u.city).sort()) },
    { name: "level", label: "Study level", options: toOptions(all.flatMap((u) => u.studyLevels)) },
    {
      name: "category",
      label: "Subject",
      options: toOptions(all.flatMap((u) => u.categories).sort()),
    },
    { name: "maxFee", label: "Starting tuition", options: feeOptions },
    { name: "intake", label: "Intake", options: toOptions(all.flatMap((u) => u.availableIntakes)) },
    {
      name: "sort",
      label: "Sort by",
      options: [
        { value: "fee-asc", label: "Lowest tuition" },
        { value: "fee-desc", label: "Highest tuition" },
      ],
    },
  ];
  return (
    <>
      <PageHeading
        title="Universities in Cyprus"
        intro="Compare locations, study levels and starting fees."
        crumbs={[{ label: "Universities" }]}
      />
      <Directory path="/universities" fields={fields} values={values} total={total} noun="result">
        {items.length ? (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {items.map((u) => (
              <UniversityCard key={u.id} university={u} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No universities match"
            text="Remove a filter or raise the fee limit to see more."
            action={<ButtonLink href="/universities">Clear all filters</ButtonLink>}
          />
        )}
        <Pagination page={page} pageCount={pageCount} path="/universities" params={values} />
        <div className="mt-8">
          <DemoNotice />
        </div>
      </Directory>
    </>
  );
}
