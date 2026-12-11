import { Button, Separator } from "@rinci-labs/ui";
import {
  AlignCenter,
  AlignLeft,
  Bold,
  Italic,
  Link2,
  Underline,
} from "lucide-react";
import { ComponentDoc } from "../../component-doc";

export function SeparatorPage() {
  return (
    <ComponentDoc
      name="Separator"
      description="A 1 px horizontal or vertical line between content sections."
      examples={[
        {
          title: "Horizontal",
          description: "Default orientation. Divides stacked sections.",
          preview: (
            <div className="w-full max-w-sm space-y-4">
              <div>
                <p className="text-sm font-medium">Personal information</p>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  Your name, email, and profile photo.
                </p>
              </div>
              <Separator />
              <div>
                <p className="text-sm font-medium">Security</p>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  Password, 2FA, and active sessions.
                </p>
              </div>
              <Separator />
              <div>
                <p className="text-sm font-medium">Notifications</p>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  Choose how and when you hear from us.
                </p>
              </div>
            </div>
          ),
          code: `<div>
  <p className="text-sm font-medium">Personal information</p>
  <p className="text-sm text-muted-foreground">Your name, email, and profile photo.</p>
</div>
<Separator />
<div>
  <p className="text-sm font-medium">Security</p>
  <p className="text-sm text-muted-foreground">Password, 2FA, and active sessions.</p>
</div>`,
          centered: false,
        },
        {
          title: "Vertical",
          description: 'Use orientation="vertical" for inline dividers.',
          preview: (
            <div className="flex h-6 items-center gap-4 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">
                Blog
              </a>
              <Separator orientation="vertical" />
              <a href="#" className="hover:text-foreground transition-colors">
                Docs
              </a>
              <Separator orientation="vertical" />
              <a href="#" className="hover:text-foreground transition-colors">
                GitHub
              </a>
              <Separator orientation="vertical" />
              <a href="#" className="hover:text-foreground transition-colors">
                Changelog
              </a>
            </div>
          ),
          code: `<div className="flex h-6 items-center gap-4 text-sm">
  <a href="#">Blog</a>
  <Separator orientation="vertical" />
  <a href="#">Docs</a>
  <Separator orientation="vertical" />
  <a href="#">GitHub</a>
</div>`,
        },
        {
          title: "With label",
          description: "Two separators around a centered label.",
          preview: (
            <div className="w-full max-w-xs">
              <div className="relative flex items-center">
                <Separator className="flex-1" />
                <span className="mx-3 text-xs text-muted-foreground">
                  OR CONTINUE WITH
                </span>
                <Separator className="flex-1" />
              </div>
            </div>
          ),
          code: `<div className="relative flex items-center">
  <Separator className="flex-1" />
  <span className="mx-3 text-xs text-muted-foreground">OR CONTINUE WITH</span>
  <Separator className="flex-1" />
</div>`,
        },
        {
          title: "Toolbar",
          description: "Short vertical rules between groups of buttons.",
          preview: (
            <div className="flex items-center gap-1 rounded-lg border border-border p-1">
              <Button variant="ghost" size="icon-sm" aria-label="Bold">
                <Bold />
              </Button>
              <Button variant="ghost" size="icon-sm" aria-label="Italic">
                <Italic />
              </Button>
              <Button variant="ghost" size="icon-sm" aria-label="Underline">
                <Underline />
              </Button>
              <Separator orientation="vertical" className="mx-1 h-5" />
              <Button variant="ghost" size="icon-sm" aria-label="Align left">
                <AlignLeft />
              </Button>
              <Button variant="ghost" size="icon-sm" aria-label="Align center">
                <AlignCenter />
              </Button>
              <Separator orientation="vertical" className="mx-1 h-5" />
              <Button variant="ghost" size="icon-sm" aria-label="Insert link">
                <Link2 />
              </Button>
            </div>
          ),
          code: `<div className="flex items-center gap-1 rounded-lg border border-border p-1">
  <Button variant="ghost" size="icon-sm" aria-label="Bold">
    <Bold />
  </Button>
  <Button variant="ghost" size="icon-sm" aria-label="Italic">
    <Italic />
  </Button>
  <Button variant="ghost" size="icon-sm" aria-label="Underline">
    <Underline />
  </Button>
  <Separator orientation="vertical" className="mx-1 h-5" />
  <Button variant="ghost" size="icon-sm" aria-label="Align left">
    <AlignLeft />
  </Button>
  <Button variant="ghost" size="icon-sm" aria-label="Align center">
    <AlignCenter />
  </Button>
  <Separator orientation="vertical" className="mx-1 h-5" />
  <Button variant="ghost" size="icon-sm" aria-label="Insert link">
    <Link2 />
  </Button>
</div>`,
        },
        {
          title: "Stats",
          description: "Divide a row of figures.",
          preview: (
            <div className="flex items-center gap-6 rounded-lg border border-border px-6 py-3">
              <div>
                <p className="text-xs text-muted-foreground">Open</p>
                <p className="text-sm font-semibold tabular-nums">12</p>
              </div>
              <Separator orientation="vertical" className="h-8" />
              <div>
                <p className="text-xs text-muted-foreground">In review</p>
                <p className="text-sm font-semibold tabular-nums">5</p>
              </div>
              <Separator orientation="vertical" className="h-8" />
              <div>
                <p className="text-xs text-muted-foreground">Merged</p>
                <p className="text-sm font-semibold tabular-nums">48</p>
              </div>
            </div>
          ),
          code: `<div className="flex items-center gap-6 rounded-lg border border-border px-6 py-3">
  <div>
    <p className="text-xs text-muted-foreground">Open</p>
    <p className="text-sm font-semibold tabular-nums">12</p>
  </div>
  <Separator orientation="vertical" className="h-8" />
  <div>
    <p className="text-xs text-muted-foreground">In review</p>
    <p className="text-sm font-semibold tabular-nums">5</p>
  </div>
  <Separator orientation="vertical" className="h-8" />
  <div>
    <p className="text-xs text-muted-foreground">Merged</p>
    <p className="text-sm font-semibold tabular-nums">48</p>
  </div>
</div>`,
        },
        {
          title: "Card footer",
          description: "A full-width rule above a card's actions.",
          preview: (
            <div className="w-full max-w-sm rounded-lg border border-border bg-card">
              <div className="p-4">
                <p className="text-sm font-medium">Pro plan</p>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  $24 per seat each month. Renews on January 1.
                </p>
              </div>
              <Separator />
              <div className="flex justify-end gap-2 p-3">
                <Button variant="ghost" size="sm">
                  Cancel plan
                </Button>
                <Button size="sm">Change plan</Button>
              </div>
            </div>
          ),
          code: `<div className="rounded-lg border border-border bg-card">
  <div className="p-4">
    <p className="text-sm font-medium">Pro plan</p>
    <p className="mt-0.5 text-sm text-muted-foreground">
      $24 per seat each month. Renews on January 1.
    </p>
  </div>
  <Separator />
  <div className="flex justify-end gap-2 p-3">
    <Button variant="ghost" size="sm">Cancel plan</Button>
    <Button size="sm">Change plan</Button>
  </div>
</div>`,
          centered: false,
        },
      ]}
      props={[
        {
          name: "orientation",
          type: '"horizontal" | "vertical"',
          default: '"horizontal"',
          description: "Direction of the separator line.",
        },
      ]}
    />
  );
}
