import { Badge } from "@rinci-labs/ui";
import { cn } from "@rinci-labs/utils";
import type * as React from "react";
import { docsLayout } from "../../lib/docs-layout";
import { DocExample } from "../docs/doc-example";
import { DocPageHeader, DocSectionHeading } from "../docs/doc-page-header";
import { AnalyticsPanel } from "./blocks/analytics-panel";
import analyticsPanelCode from "./blocks/analytics-panel.tsx?raw";
import { Pricing } from "./blocks/pricing";
import pricingCode from "./blocks/pricing.tsx?raw";
import { SettingsPanel } from "./blocks/settings-panel";
import settingsPanelCode from "./blocks/settings-panel.tsx?raw";
import { SignIn } from "./blocks/sign-in";
import signInCode from "./blocks/sign-in.tsx?raw";
import { StatsOverview } from "./blocks/stats-overview";
import statsOverviewCode from "./blocks/stats-overview.tsx?raw";
import { TransactionsList } from "./blocks/transactions-list";
import transactionsListCode from "./blocks/transactions-list.tsx?raw";

interface Block {
  id: string;
  title: string;
  description: string;
  tags: string[];
  component: React.ComponentType;
  /** The block file itself, so the snippet can never drift from the preview. */
  code: string;
}

const BLOCKS: Block[] = [
  {
    id: "stats-overview",
    title: "Stats overview",
    description: "KPI cards above a revenue chart.",
    tags: ["Card", "Badge", "Chart", "ToggleGroup"],
    component: StatsOverview,
    code: statsOverviewCode,
  },
  {
    id: "analytics-panel",
    title: "Analytics panel",
    description: "Area chart and a donut with legend.",
    tags: ["Card", "Chart"],
    component: AnalyticsPanel,
    code: analyticsPanelCode,
  },
  {
    id: "transactions-list",
    title: "Transactions list",
    description: "Searchable payments list.",
    tags: ["Card", "Avatar", "Badge", "Input", "Button"],
    component: TransactionsList,
    code: transactionsListCode,
  },
  {
    id: "settings-panel",
    title: "Settings panel",
    description: "Notification switches and storage usage.",
    tags: ["Card", "Switch", "Progress", "Separator"],
    component: SettingsPanel,
    code: settingsPanelCode,
  },
  {
    id: "pricing",
    title: "Pricing",
    description: "Three plans, one highlighted.",
    tags: ["Card", "Badge", "Button"],
    component: Pricing,
    code: pricingCode,
  },
  {
    id: "sign-in",
    title: "Sign in",
    description: "Email, password and one social provider.",
    tags: ["Card", "Input", "Label", "Checkbox", "Button"],
    component: SignIn,
    code: signInCode,
  },
];

function BlockSection({ block }: { block: Block }) {
  return (
    <section id={block.id} className={cn(docsLayout.scrollAnchor, "space-y-3")}>
      <DocSectionHeading title={block.title} description={block.description} />
      <div className="flex flex-wrap gap-1.5">
        {block.tags.map((tag) => (
          <Badge key={tag} variant="outline" size="sm">
            {tag}
          </Badge>
        ))}
      </div>

      <DocExample
        preview={<block.component />}
        code={block.code}
        lang="tsx"
        filename={`${block.id}.tsx`}
        centered={false}
        previewClassName="overflow-auto bg-muted/40 p-4 sm:p-6"
      />
    </section>
  );
}

export function BlocksPage() {
  return (
    <article className={docsLayout.article}>
      <DocPageHeader
        eyebrow="Examples"
        title="Blocks"
        description="One file each. Copy it, replace the data."
      />

      {BLOCKS.map((block) => (
        <BlockSection key={block.id} block={block} />
      ))}
    </article>
  );
}
