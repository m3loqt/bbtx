// Keeps "AI-enabled" from breaking at its hyphen when a large headline wraps.
export function KeepAiEnabled({ children }: { children: string }) {
  return children.split(/(AI-enabled)/).map((part) =>
    part === "AI-enabled" ? (
      <span key={part} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
