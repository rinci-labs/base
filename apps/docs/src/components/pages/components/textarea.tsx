import { Button, Label, Textarea } from "@rinci-labs/ui";
import * as React from "react";
import { ComponentDoc } from "../../component-doc";

export function TextareaPage() {
  return (
    <ComponentDoc
      name="Textarea"
      description="Multi-line text input with an error state."
      examples={[
        {
          title: "Default",
          description: "Pair with a Label through matching id and htmlFor.",
          preview: (
            <div className="w-full max-w-sm space-y-1.5">
              <Label htmlFor="ta-msg">Message</Label>
              <Textarea
                id="ta-msg"
                placeholder="Write your message…"
                rows={4}
              />
            </div>
          ),
          code: `<Label htmlFor="msg">Message</Label>
<Textarea id="msg" placeholder="Write your message…" rows={4} />`,
          centered: false,
        },
        {
          title: "Character count",
          description: "Show remaining characters from your own state.",
          preview: <CharCountTextarea />,
          code: `const MAX = 280;
const [text, setText] = React.useState("");

<div className="w-full max-w-sm space-y-1.5">
  <div className="flex justify-between items-center">
    <Label htmlFor="bio">Bio</Label>
    <span className={cn(
      "text-xs text-muted-foreground",
      text.length > MAX * 0.9 && "text-warning",
      text.length >= MAX && "text-destructive"
    )}>
      {text.length}/{MAX}
    </span>
  </div>
  <Textarea
    id="bio"
    value={text}
    onChange={(e) => setText(e.target.value.slice(0, MAX))}
    placeholder="Tell us about yourself…"
    rows={4}
  />
</div>`,
          centered: false,
        },
        {
          title: "Error state",
          description: "Shows a destructive ring and sets aria-invalid.",
          preview: (
            <div className="w-full max-w-sm space-y-1.5">
              <Label htmlFor="ta-err" required>
                Bio
              </Label>
              <Textarea id="ta-err" error defaultValue="x" rows={3} />
              <p className="text-xs text-destructive">
                Bio must be at least 10 characters.
              </p>
            </div>
          ),
          code: `<Label htmlFor="bio" required>Bio</Label>
<Textarea id="bio" error defaultValue="x" rows={3} />
<p className="text-xs text-destructive">
  Bio must be at least 10 characters.
</p>`,
          centered: false,
        },
        {
          title: "Disabled",
          description: "Non-interactive at 50% opacity.",
          preview: (
            <div className="w-full max-w-sm space-y-1.5 opacity-50">
              <Label htmlFor="ta-dis" className="cursor-not-allowed">
                Notes
              </Label>
              <Textarea
                id="ta-dis"
                disabled
                defaultValue="This field cannot be edited in your current role."
                rows={3}
              />
            </div>
          ),
          code: `<div className="opacity-50">
  <Label htmlFor="notes" className="cursor-not-allowed">Notes</Label>
  <Textarea
    id="notes"
    disabled
    defaultValue="This field cannot be edited in your current role."
    rows={3}
  />
</div>`,
          centered: false,
        },
        {
          title: "Sizes",
          description: "sm, default, and lg change padding and text size.",
          preview: (
            <div className="w-full max-w-sm space-y-3">
              <Textarea
                size="sm"
                aria-label="Internal note"
                placeholder="Add an internal note…"
                rows={2}
              />
              <Textarea
                aria-label="Reply"
                placeholder="Reply to the customer…"
                rows={2}
              />
              <Textarea
                size="lg"
                aria-label="Announcement"
                placeholder="Write an announcement…"
                rows={2}
              />
            </div>
          ),
          code: `<Textarea size="sm" aria-label="Internal note" placeholder="Add an internal note…" rows={2} />
<Textarea aria-label="Reply" placeholder="Reply to the customer…" rows={2} />
<Textarea size="lg" aria-label="Announcement" placeholder="Write an announcement…" rows={2} />`,
          centered: false,
        },
        {
          title: "Helper text",
          description: "Link the hint with aria-describedby.",
          preview: (
            <div className="w-full max-w-sm space-y-1.5">
              <Label htmlFor="ta-notes">Release notes</Label>
              <Textarea
                id="ta-notes"
                aria-describedby="ta-notes-hint"
                defaultValue="Fixed the export timeout on large workspaces."
                rows={3}
              />
              <p id="ta-notes-hint" className="text-xs text-muted-foreground">
                Shown on the public changelog. Markdown is supported.
              </p>
            </div>
          ),
          code: `<Label htmlFor="notes">Release notes</Label>
<Textarea
  id="notes"
  aria-describedby="notes-hint"
  defaultValue="Fixed the export timeout on large workspaces."
  rows={3}
/>
<p id="notes-hint" className="text-xs text-muted-foreground">
  Shown on the public changelog. Markdown is supported.
</p>`,
          centered: false,
        },
        {
          title: "Comment form",
          description: "Buttons stay disabled until there is text.",
          preview: <CommentForm />,
          code: `const [comment, setComment] = React.useState("");

<Textarea
  aria-label="Comment"
  value={comment}
  onChange={(e) => setComment(e.target.value)}
  placeholder="Leave a comment…"
  rows={3}
  className="resize-none"
/>
<Button variant="ghost" size="sm" disabled={!comment} onPress={() => setComment("")}>
  Clear
</Button>
<Button size="sm" disabled={!comment.trim()} onPress={() => setComment("")}>
  Comment
</Button>`,
          centered: false,
        },
      ]}
      props={[
        {
          name: "error",
          type: "boolean",
          default: "false",
          description: "Applies a destructive ring and sets aria-invalid.",
        },
        {
          name: "rows",
          type: "number",
          default: "3",
          description: "Initial visible text rows.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description:
            "Prevents editing. Shows 50% opacity and a not-allowed cursor.",
        },
        {
          name: "placeholder",
          type: "string",
          description: "Text shown when the field is empty.",
        },
      ]}
    />
  );
}

function CharCountTextarea() {
  const MAX = 280;
  const [text, setText] = React.useState("");
  const remaining = MAX - text.length;
  const isNearLimit = text.length > MAX * 0.9;
  const isAtLimit = text.length >= MAX;

  return (
    <div className="w-full max-w-sm space-y-1.5">
      <div className="flex items-center justify-between">
        <Label htmlFor="ta-bio">Bio</Label>
        <span
          className={[
            "text-xs",
            isAtLimit
              ? "text-destructive font-medium"
              : isNearLimit
                ? "text-warning"
                : "text-muted-foreground",
          ].join(" ")}
        >
          {remaining} remaining
        </span>
      </div>
      <Textarea
        id="ta-bio"
        value={text}
        onChange={(e) => setText(e.target.value.slice(0, MAX))}
        placeholder="Tell us about yourself…"
        rows={4}
        error={isAtLimit}
      />
    </div>
  );
}

function CommentForm() {
  const [comment, setComment] = React.useState("");
  return (
    <div className="w-full max-w-sm space-y-2">
      <Textarea
        aria-label="Comment"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Leave a comment…"
        rows={3}
        className="resize-none"
      />
      <div className="flex justify-end gap-2">
        <Button
          variant="ghost"
          size="sm"
          disabled={!comment}
          onPress={() => setComment("")}
        >
          Clear
        </Button>
        <Button
          size="sm"
          disabled={!comment.trim()}
          onPress={() => setComment("")}
        >
          Comment
        </Button>
      </div>
    </div>
  );
}
