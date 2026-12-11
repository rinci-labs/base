import { docsLayout } from "../../lib/docs-layout";
import { DocPageHeader } from "../docs/doc-page-header";
import { ThemeCustomizer } from "../theme/ThemeCustomizer";

export function ThemePage() {
  return (
    <article className={docsLayout.article}>
      <DocPageHeader
        eyebrow="Customization"
        title="Theme"
        description="Pick colours, radius and motion, then copy the CSS."
      />

      <ThemeCustomizer />
    </article>
  );
}
