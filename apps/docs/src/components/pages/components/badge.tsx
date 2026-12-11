import { Badge, Button } from "@rinci-labs/ui";
import { Check, Clock, GitBranch } from "lucide-react";
import { ComponentDoc } from "../../component-doc";

export function BadgePage() {
  return (
    <ComponentDoc
      name="Badge"
      description="Small inline label for a status, category, or count."
      examples={[
        {
          title: "Variants",
          preview: (
            <div className="flex flex-wrap items-center gap-2">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="ghost">Ghost</Badge>
              <Badge variant="destructive">Destructive</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
            </div>
          ),
          code: `<Badge>Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="outline">Outline</Badge>
<Badge variant="ghost">Ghost</Badge>
<Badge variant="destructive">Destructive</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>`,
        },
        {
          title: "In context",
          description: "Badges as status labels in a list.",
          preview: (
            <div className="flex flex-col gap-3 w-full max-w-xs">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">API status</span>
                <Badge variant="success">Operational</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Build</span>
                <Badge variant="warning">Degraded</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Payments</span>
                <Badge variant="destructive">Outage</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Feature flag</span>
                <Badge variant="secondary">Beta</Badge>
              </div>
            </div>
          ),
          code: `<div className="flex items-center justify-between">
  <span>API status</span>
  <Badge variant="success">Operational</Badge>
</div>
<div className="flex items-center justify-between">
  <span>Build</span>
  <Badge variant="warning">Degraded</Badge>
</div>`,
          centered: false,
        },
        {
          title: "Sizes",
          description: "Small, default and large, set with size.",
          preview: (
            <div className="flex flex-wrap items-center gap-2">
              <Badge size="sm">Small</Badge>
              <Badge>Default</Badge>
              <Badge size="lg">Large</Badge>
            </div>
          ),
          code: `<Badge size="sm">Small</Badge>
<Badge>Default</Badge>
<Badge size="lg">Large</Badge>`,
        },
        {
          title: "With icon",
          description: "Add gap-1 and a 12 px icon before the text.",
          preview: (
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="success" className="gap-1">
                <Check className="size-3" />
                Verified
              </Badge>
              <Badge variant="warning" className="gap-1">
                <Clock className="size-3" />
                Pending review
              </Badge>
              <Badge variant="outline" className="gap-1">
                <GitBranch className="size-3" />
                main
              </Badge>
            </div>
          ),
          code: `<Badge variant="success" className="gap-1">
  <Check className="size-3" />
  Verified
</Badge>
<Badge variant="warning" className="gap-1">
  <Clock className="size-3" />
  Pending review
</Badge>
<Badge variant="outline" className="gap-1">
  <GitBranch className="size-3" />
  main
</Badge>`,
        },
        {
          title: "Counts",
          description: "Small badges as counters inside buttons.",
          preview: (
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="outline">
                Inbox
                <Badge size="sm">12</Badge>
              </Button>
              <Button variant="outline">
                Drafts
                <Badge size="sm" variant="secondary">
                  3
                </Badge>
              </Button>
              <Button variant="outline">
                Failed
                <Badge size="sm" variant="destructive">
                  1
                </Badge>
              </Button>
            </div>
          ),
          code: `<Button variant="outline">
  Inbox
  <Badge size="sm">12</Badge>
</Button>
<Button variant="outline">
  Drafts
  <Badge size="sm" variant="secondary">3</Badge>
</Button>
<Button variant="outline">
  Failed
  <Badge size="sm" variant="destructive">1</Badge>
</Button>`,
        },
      ]}
      props={[
        {
          name: "variant",
          type: '"default" | "secondary" | "outline" | "ghost" | "destructive" | "success" | "warning"',
          default: '"default"',
          description: "Visual style.",
        },
      ]}
    />
  );
}
