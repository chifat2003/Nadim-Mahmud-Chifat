function inlineFormat(text: string) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);

  return parts.map((part, index) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={index}
          className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[0.9em]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }

    return part;
  });
}

export function BlogPostBody({ content }: { content: string }) {
  const blocks = content
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);

  return (
    <div className="flex flex-col gap-6 text-base leading-8 text-foreground-muted">
      {blocks.map((block, index) => {
        if (block.startsWith("```")) {
          const code = block.replace(/^```[a-zA-Z]*\n?/, "").replace(/```$/, "");
          return (
            <pre
              key={index}
              className="overflow-x-auto rounded-lg border border-border bg-surface p-4 text-sm leading-6"
            >
              <code>{code}</code>
            </pre>
          );
        }

        if (block.startsWith("### ")) {
          return (
            <h3 key={index} className="pt-2 text-xl font-semibold text-foreground">
              {inlineFormat(block.slice(4))}
            </h3>
          );
        }

        if (block.startsWith("## ")) {
          return (
            <h2 key={index} className="pt-4 text-2xl font-semibold text-foreground">
              {inlineFormat(block.slice(3))}
            </h2>
          );
        }

        if (block.startsWith("# ")) {
          return (
            <h2 key={index} className="pt-4 text-2xl font-semibold text-foreground">
              {inlineFormat(block.slice(2))}
            </h2>
          );
        }

        if (block.split("\n").every((line) => line.trim().startsWith("- "))) {
          return (
            <ul key={index} className="list-disc space-y-2 pl-5">
              {block.split("\n").map((line) => (
                <li key={line}>{inlineFormat(line.trim().slice(2))}</li>
              ))}
            </ul>
          );
        }

        return <p key={index}>{inlineFormat(block)}</p>;
      })}
    </div>
  );
}
