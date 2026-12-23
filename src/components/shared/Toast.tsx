"use client";

import { useEffect } from "react";

export function Toast({ message, onDone }: { message: string; onDone: () => void }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onDone, 3000);
    return () => clearTimeout(timer);
  }, [message, onDone]);
  return (
    <div role="status" className="fixed inset-x-4 bottom-24 z-40 mx-auto max-w-sm md:bottom-6">
      {message && <p className="rounded-md bg-primary p-3 text-center text-white">{message}</p>}
    </div>
  );
}
