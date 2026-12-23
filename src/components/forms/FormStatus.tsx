import type { SubmissionResult } from "@/types/inquiry";

export function FormStatus({
  result,
  failed,
}: {
  result: SubmissionResult | null;
  failed: boolean;
}) {
  return (
    <>
      {failed && (
        <p role="alert" className="rounded-md bg-red-50 p-4 text-danger">
          We could not submit the form. Your entries are still here, so please try again.
        </p>
      )}
      <div role="status">
        {result?.ok && (
          <p className="rounded-md bg-accent-soft p-4">
            <strong>Demo submission complete.</strong> {result.message}
          </p>
        )}
      </div>
    </>
  );
}
