export function RichText({ parts, italicSpace = true }) {
  if (!Array.isArray(parts)) {
    return parts ?? null;
  }

  return parts.map((part, idx) =>
    part.italic ? (
      <em key={idx} className={`italic ${italicSpace ? 'pr-0.5' : ''}`.trim()}>
        {part.text}
      </em>
    ) : (
      <span key={idx}>{part.text}</span>
    )
  );
}

