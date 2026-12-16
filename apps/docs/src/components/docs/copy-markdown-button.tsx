import { useCopyToClipboard } from "@rinci/ui";
import { extractComponentMarkdown } from "../../lib/page-markdown";
import { DocCopyButton } from "./doc-page-header";

let llmsTxtPromise: Promise<string> | null = null;

function loadLlmsTxt(): Promise<string> {
  llmsTxtPromise ??= fetch("/llms.txt").then((res) => {
    if (!res.ok) throw new Error(`Failed to load /llms.txt: ${res.status}`);
    return res.text();
  });
  // A failed request is not cached, so the next click tries again.
  llmsTxtPromise.catch(() => {
    llmsTxtPromise = null;
  });
  return llmsTxtPromise;
}

/**
 * Copies the page's section of /llms.txt. The file is fetched on the first
 * click, not on every page view; a page without a section copies a link.
 */
export function CopyMarkdownButton({ name }: { name: string }) {
  const { copy } = useCopyToClipboard();

  return (
    <DocCopyButton
      label="Copy page"
      copiedLabel="Copied"
      onClick={async () => {
        const fallback = `[${name}](${window.location.href})`;
        try {
          const markdown = extractComponentMarkdown(await loadLlmsTxt(), name);
          await copy(markdown ?? fallback);
        } catch {
          await copy(fallback);
        }
      }}
    />
  );
}
