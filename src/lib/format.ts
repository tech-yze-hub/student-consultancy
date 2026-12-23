export function formatDuration({
  duration,
  durationUnit,
}: {
  duration: number;
  durationUnit: "months" | "years";
}): string {
  const unit = duration === 1 ? durationUnit.slice(0, -1) : durationUnit;
  return `${duration} ${unit}`;
}
