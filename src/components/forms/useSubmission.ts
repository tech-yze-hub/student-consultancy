import { useState } from "react";
import type { SubmissionResult } from "@/types/inquiry";

export function useSubmission<T>(send: (input: T) => Promise<SubmissionResult>) {
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const [failed, setFailed] = useState(false);
  const submit = async (input: T) => {
    setResult(null);
    setFailed(false);
    try {
      const response = await send(input);
      if (response.ok) setResult(response);
      else setFailed(true);
    } catch {
      setFailed(true);
    }
  };
  return { result, failed, submit };
}
