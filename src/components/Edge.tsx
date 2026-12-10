/** An organic edge between two grounds: a backwater bank rather than a straight cut. */
export function Edge({ position = "top", color = "var(--color-mist)", variant = 0 }: { position?: "top" | "bottom"; color?: string; variant?: 0 | 1 }) {
  const d = variant === 0
    ? "M0 0h1440v28c-96 18-190 30-310 22-140-10-214-34-372-34-160 0-246 34-402 36C220 54 112 40 0 22Z"
    : "M0 0h1440v20c-120 26-236 40-372 30-130-10-206-38-346-36-150 2-246 40-412 40C186 54 92 40 0 26Z";
  return (
    <svg className={`edge edge--${position}`} style={{ ["--edge" as string]: color }} viewBox="0 0 1440 64" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d={d} fill="currentColor" />
    </svg>
  );
}
