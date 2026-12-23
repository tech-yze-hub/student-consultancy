import { ButtonLink } from "@/components/ui/Button";

interface Props {
  page: number;
  pageCount: number;
  path: string;
  params: Record<string, string>;
}

export function Pagination({ page, pageCount, path, params }: Props) {
  if (pageCount <= 1) return null;
  const href = (target: number) => {
    const query = new URLSearchParams(
      Object.entries({ ...params, page: String(target) }).filter(([, v]) => v),
    );
    return `${path}?${query}`;
  };
  return (
    <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-4">
      {page > 1 && (
        <ButtonLink variant="secondary" href={href(page - 1)}>
          Previous
        </ButtonLink>
      )}
      <span aria-current="page">
        Page {page} of {pageCount}
      </span>
      {page < pageCount && (
        <ButtonLink variant="secondary" href={href(page + 1)}>
          Next
        </ButtonLink>
      )}
    </nav>
  );
}
