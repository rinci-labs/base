import {
  Card,
  SwipeActions,
  type SwipeSide,
  useSwipeActions,
} from "@rinci-labs/ui";
import { cn } from "@rinci-labs/utils";
import {
  Archive,
  BellOff,
  Check,
  CheckCircle2,
  CreditCard,
  Edit3,
  Flag,
  LogOut,
  MoreHorizontal,
  Pin,
  Share2,
  Star,
  Trash2,
} from "lucide-react";
import * as React from "react";
import { ComponentDoc } from "../../component-doc";

/* ── Demo data ───────────────────────────────────────────────────────────── */
const EMAILS = [
  {
    id: 1,
    from: "Alice Johnson",
    subject: "Q4 Report Review",
    preview: "Please review the attached...",
    time: "2m ago",
    unread: true,
  },
  {
    id: 2,
    from: "Bob Martinez",
    subject: "Team Lunch Friday",
    preview: "Are you coming to lunch?",
    time: "1h ago",
    unread: false,
  },
  {
    id: 3,
    from: "Carol White",
    subject: "Design Feedback",
    preview: "The new mockups look great!",
    time: "3h ago",
    unread: true,
  },
];

const TASKS = [
  { id: 1, label: "Submit expense report", done: false },
  { id: 2, label: "Review pull request #42", done: false },
  { id: 3, label: "Update documentation", done: false },
];

/* ── Swipe-to-pay demo ───────────────────────────────────────────────────── */
function SwipeToPayDemo() {
  const [status, setStatus] = React.useState<"idle" | "done">("idle");

  if (status === "done") {
    return (
      <div className="w-full max-w-sm rounded-xl border bg-success/10 px-4 py-6 text-center">
        <CheckCircle2 className="mx-auto mb-2 size-8 text-success" />
        <p className="text-sm font-semibold">Payment sent!</p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          $42.00 → Alice Johnson
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-4 text-xs text-muted-foreground underline underline-offset-2"
        >
          Reset demo
        </button>
      </div>
    );
  }

  return (
    <SwipeActions
      fullSwipe
      onFullSwipe={() => setStatus("done")}
      className="w-full max-w-sm rounded-xl border"
    >
      <SwipeActions.Left>
        <SwipeActions.Action
          variant="success"
          aria-label="Pay"
          onClick={() => setStatus("done")}
        >
          <CreditCard />
          Pay
        </SwipeActions.Action>
      </SwipeActions.Left>
      <SwipeActions.Content className="bg-background px-4 py-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Payment to</p>
            <p className="text-sm font-semibold">Alice Johnson</p>
          </div>
          <p className="text-lg font-bold tabular-nums">$42.00</p>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Swipe right to reveal Pay, or drag all the way across to confirm
          instantly.
        </p>
      </SwipeActions.Content>
    </SwipeActions>
  );
}

/* ── Page ────────────────────────────────────────────────────────────────── */
export function SwipeActionsPage() {
  const [emails, setEmails] = React.useState(EMAILS);
  const [tasks, setTasks] = React.useState(TASKS);

  const removeEmail = (id: number) =>
    setEmails((p) => p.filter((e) => e.id !== id));
  const doneTask = (id: number) =>
    setTasks((p) => p.map((t) => (t.id === id ? { ...t, done: true } : t)));
  const removeTask = (id: number) =>
    setTasks((p) => p.filter((t) => t.id !== id));

  return (
    <ComponentDoc
      name="SwipeActions"
      description="Swipe content in any direction to reveal actions, by touch or mouse."
      examples={[
        {
          title: "Swipe left",
          description: "The Right slot shows when the row is swiped left.",
          centered: false,
          preview: (
            <div className="w-full max-w-sm divide-y rounded-xl overflow-hidden border">
              {emails.map((email) => (
                <SwipeActions key={email.id}>
                  <SwipeActions.Right>
                    <SwipeActions.Action
                      variant="secondary"
                      aria-label="Archive"
                      onClick={() => removeEmail(email.id)}
                    >
                      <Archive />
                      Archive
                    </SwipeActions.Action>
                    <SwipeActions.Action
                      variant="destructive"
                      aria-label="Delete"
                      onClick={() => removeEmail(email.id)}
                    >
                      <Trash2 />
                      Delete
                    </SwipeActions.Action>
                  </SwipeActions.Right>
                  <SwipeActions.Content className="bg-background px-4 py-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          {email.unread && (
                            <span className="h-2 w-2 rounded-full bg-primary shrink-0" />
                          )}
                          <p className="text-sm font-medium truncate">
                            {email.from}
                          </p>
                        </div>
                        <p className="text-xs font-medium truncate mt-0.5">
                          {email.subject}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {email.preview}
                        </p>
                      </div>
                      <span className="text-xs text-muted-foreground shrink-0">
                        {email.time}
                      </span>
                    </div>
                  </SwipeActions.Content>
                </SwipeActions>
              ))}
              {emails.length === 0 && (
                <div className="px-4 py-8 text-center text-sm text-muted-foreground">
                  Inbox zero 🎉
                </div>
              )}
            </div>
          ),
          code: `<SwipeActions>
  <SwipeActions.Right>
    <SwipeActions.Action variant="secondary" onClick={archive}>
      <Archive /> Archive
    </SwipeActions.Action>
    <SwipeActions.Action variant="destructive" onClick={remove}>
      <Trash2 /> Delete
    </SwipeActions.Action>
  </SwipeActions.Right>
  <SwipeActions.Content className="bg-background px-4 py-3">
    {/* row content */}
  </SwipeActions.Content>
</SwipeActions>`,
        },
        {
          title: "Both sides",
          description: "Swipe right to complete, left to delete.",
          centered: false,
          preview: (
            <div className="w-full max-w-sm divide-y rounded-xl overflow-hidden border">
              {tasks.map((task) => (
                <SwipeActions key={task.id}>
                  <SwipeActions.Left>
                    <SwipeActions.Action
                      variant="success"
                      aria-label="Complete"
                      onClick={() => doneTask(task.id)}
                    >
                      <Check />
                      Done
                    </SwipeActions.Action>
                  </SwipeActions.Left>
                  <SwipeActions.Right>
                    <SwipeActions.Action
                      variant="destructive"
                      aria-label="Delete"
                      onClick={() => removeTask(task.id)}
                    >
                      <Trash2 />
                      Delete
                    </SwipeActions.Action>
                  </SwipeActions.Right>
                  <SwipeActions.Content className="bg-background px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          "h-4 w-4 rounded-full border-2 shrink-0 transition-colors",
                          task.done
                            ? "border-success bg-success"
                            : "border-muted-foreground/40",
                        )}
                      />
                      <span
                        className={cn(
                          "text-sm",
                          task.done && "line-through text-muted-foreground",
                        )}
                      >
                        {task.label}
                      </span>
                    </div>
                  </SwipeActions.Content>
                </SwipeActions>
              ))}
            </div>
          ),
          code: `<SwipeActions>
  <SwipeActions.Left>
    <SwipeActions.Action variant="success" onClick={complete}>
      <Check /> Done
    </SwipeActions.Action>
  </SwipeActions.Left>
  <SwipeActions.Right>
    <SwipeActions.Action variant="destructive" onClick={remove}>
      <Trash2 /> Delete
    </SwipeActions.Action>
  </SwipeActions.Right>
  <SwipeActions.Content className="bg-background px-4 py-3.5">
    {/* task row */}
  </SwipeActions.Content>
</SwipeActions>`,
        },
        {
          title: "Swipe to pay",
          description:
            "fullSwipe fires the primary action on a full-width swipe.",
          preview: <SwipeToPayDemo />,
          code: `<SwipeActions
  fullSwipe
  onFullSwipe={handlePay}
>
  <SwipeActions.Left>
    <SwipeActions.Action variant="success" onClick={handlePay}>
      <CreditCard /> Pay
    </SwipeActions.Action>
  </SwipeActions.Left>
  <SwipeActions.Content className="bg-background px-4 py-4">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs text-muted-foreground">Payment to</p>
        <p className="text-sm font-semibold">Alice Johnson</p>
      </div>
      <p className="text-lg font-bold">$42.00</p>
    </div>
  </SwipeActions.Content>
</SwipeActions>`,
        },
        {
          title: "Up and down",
          description: "Top slot shows on swipe down, Bottom slot on swipe up.",
          preview: (
            <SwipeActions className="w-full max-w-sm rounded-xl">
              <SwipeActions.Top>
                <SwipeActions.Action variant="secondary">
                  <Share2 /> Share
                </SwipeActions.Action>
                <SwipeActions.Action variant="warning">
                  <Pin /> Pin
                </SwipeActions.Action>
                <SwipeActions.Action variant="default">
                  <Star /> Star
                </SwipeActions.Action>
              </SwipeActions.Top>
              <SwipeActions.Bottom>
                <SwipeActions.Action variant="secondary">
                  <Edit3 /> Edit
                </SwipeActions.Action>
                <SwipeActions.Action variant="destructive">
                  <Trash2 /> Delete
                </SwipeActions.Action>
                <SwipeActions.Action variant="default">
                  <Archive /> Archive
                </SwipeActions.Action>
              </SwipeActions.Bottom>
              <SwipeActions.Content>
                <Card>
                  <Card.Content className="flex flex-col items-center gap-1 py-6 text-center">
                    <p className="text-sm font-medium">Swipe up or down</p>
                    <p className="text-xs text-muted-foreground">
                      Reveals Top or Bottom action slots
                    </p>
                  </Card.Content>
                </Card>
              </SwipeActions.Content>
            </SwipeActions>
          ),
          code: `<SwipeActions>
  <SwipeActions.Top>
    <SwipeActions.Action variant="secondary"><Share2 /> Share</SwipeActions.Action>
    <SwipeActions.Action variant="warning"><Pin /> Pin</SwipeActions.Action>
  </SwipeActions.Top>
  <SwipeActions.Bottom>
    <SwipeActions.Action variant="destructive"><Trash2 /> Delete</SwipeActions.Action>
  </SwipeActions.Bottom>
  <SwipeActions.Content>
    <Card>...</Card>
  </SwipeActions.Content>
</SwipeActions>`,
        },
        {
          title: "Four directions",
          description: "All four slots on one item.",
          preview: (
            <SwipeActions className="w-full max-w-sm rounded-xl">
              <SwipeActions.Left>
                <SwipeActions.Action variant="success">
                  <Check /> Done
                </SwipeActions.Action>
              </SwipeActions.Left>
              <SwipeActions.Right>
                <SwipeActions.Action variant="destructive">
                  <Trash2 /> Delete
                </SwipeActions.Action>
              </SwipeActions.Right>
              <SwipeActions.Top>
                <SwipeActions.Action variant="secondary">
                  <Share2 /> Share
                </SwipeActions.Action>
                <SwipeActions.Action variant="warning">
                  <Flag /> Flag
                </SwipeActions.Action>
              </SwipeActions.Top>
              <SwipeActions.Bottom>
                <SwipeActions.Action variant="default">
                  <Archive /> Archive
                </SwipeActions.Action>
                <SwipeActions.Action variant="secondary">
                  <Edit3 /> Edit
                </SwipeActions.Action>
              </SwipeActions.Bottom>
              <SwipeActions.Content>
                <Card>
                  <Card.Content className="flex flex-col items-center gap-1 py-6 text-center">
                    <p className="text-sm font-medium">Swipe any direction</p>
                    <p className="text-xs text-muted-foreground">← → ↑ ↓</p>
                  </Card.Content>
                </Card>
              </SwipeActions.Content>
            </SwipeActions>
          ),
          code: `<SwipeActions>
  <SwipeActions.Left>
    <SwipeActions.Action variant="success"><Check /> Done</SwipeActions.Action>
  </SwipeActions.Left>
  <SwipeActions.Right>
    <SwipeActions.Action variant="destructive"><Trash2 /> Delete</SwipeActions.Action>
  </SwipeActions.Right>
  <SwipeActions.Top>
    <SwipeActions.Action variant="secondary"><Share2 /> Share</SwipeActions.Action>
  </SwipeActions.Top>
  <SwipeActions.Bottom>
    <SwipeActions.Action variant="default"><Archive /> Archive</SwipeActions.Action>
  </SwipeActions.Bottom>
  <SwipeActions.Content>...</SwipeActions.Content>
</SwipeActions>`,
        },
        {
          title: "Disabled",
          description: "Locks the item in place.",
          preview: (
            <SwipeActions
              disabled
              className="w-full max-w-sm rounded-xl border"
            >
              <SwipeActions.Right>
                <SwipeActions.Action variant="destructive">
                  <Trash2 /> Delete
                </SwipeActions.Action>
              </SwipeActions.Right>
              <SwipeActions.Content className="bg-background px-4 py-3.5">
                <p className="text-sm text-muted-foreground">
                  Swipe is disabled
                </p>
              </SwipeActions.Content>
            </SwipeActions>
          ),
          code: `<SwipeActions disabled>
  <SwipeActions.Right>
    <SwipeActions.Action variant="destructive">Delete</SwipeActions.Action>
  </SwipeActions.Right>
  <SwipeActions.Content>Row content</SwipeActions.Content>
</SwipeActions>`,
        },
        {
          title: "Open from button",
          description: "useSwipeActions opens a side from inside the row.",
          centered: false,
          preview: (
            <SwipeActions className="w-full max-w-sm rounded-xl border">
              <SwipeActions.Right>
                <SwipeActions.Action variant="secondary" aria-label="Mute">
                  <BellOff />
                  Mute
                </SwipeActions.Action>
                <SwipeActions.Action variant="destructive" aria-label="Leave">
                  <LogOut />
                  Leave
                </SwipeActions.Action>
              </SwipeActions.Right>
              <SwipeActions.Content className="flex items-center justify-between gap-3 bg-background px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">
                    Design critique
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    Priya shared the new pricing page mockups
                  </p>
                </div>
                <RowActionsButton />
              </SwipeActions.Content>
            </SwipeActions>
          ),
          code: `function RowActionsButton() {
  const { openSide, open, close } = useSwipeActions();

  return (
    <button
      type="button"
      aria-label="Show actions"
      onPointerDown={(e) => e.stopPropagation()}
      onClick={() => (openSide === "right" ? close() : open("right"))}
      className="shrink-0 rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground"
    >
      <MoreHorizontal className="size-4" />
    </button>
  );
}

<SwipeActions>
  <SwipeActions.Right>
    <SwipeActions.Action variant="secondary" aria-label="Mute">
      <BellOff /> Mute
    </SwipeActions.Action>
    <SwipeActions.Action variant="destructive" aria-label="Leave">
      <LogOut /> Leave
    </SwipeActions.Action>
  </SwipeActions.Right>
  <SwipeActions.Content className="flex items-center justify-between gap-3 bg-background px-4 py-3">
    <div className="min-w-0">
      <p className="truncate text-sm font-medium">Design critique</p>
      <p className="truncate text-xs text-muted-foreground">
        Priya shared the new pricing page mockups
      </p>
    </div>
    <RowActionsButton />
  </SwipeActions.Content>
</SwipeActions>`,
        },
        {
          title: "Open state",
          description: "onOpenChange reports the revealed side, or null.",
          centered: false,
          preview: <OpenStateDemo />,
          code: `const [side, setSide] = React.useState<SwipeSide>(null);

<SwipeActions onOpenChange={setSide}>
  <SwipeActions.Left>
    <SwipeActions.Action variant="warning" aria-label="Pin">
      <Pin /> Pin
    </SwipeActions.Action>
  </SwipeActions.Left>
  <SwipeActions.Right>
    <SwipeActions.Action variant="secondary" aria-label="Archive">
      <Archive /> Archive
    </SwipeActions.Action>
  </SwipeActions.Right>
  <SwipeActions.Content className="bg-background px-4 py-3">
    <p className="text-sm font-medium">Invoice INV-2041</p>
    <p className="text-xs text-muted-foreground">
      Northwind Traders, due March 14
    </p>
  </SwipeActions.Content>
</SwipeActions>

<p>{side ? \`Showing \${side} actions\` : "Closed"}</p>`,
        },
      ]}
      props={[
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Disables all swipe interactions.",
        },
        {
          name: "threshold",
          type: "number",
          default: "0.4",
          description: "Fraction of slot size (0 to 1) dragged to snap open.",
        },
        {
          name: "overscroll",
          type: "number",
          default: "0.15",
          description:
            "Rubber-band resistance past the slot edge (0 to 1). Lower resists more.",
        },
        {
          name: "fullSwipe",
          type: "boolean",
          default: "false",
          description: "Lets a full-width swipe fire the primary action.",
        },
        {
          name: "fullSwipeThreshold",
          type: "number",
          default: "0.55",
          description:
            "Fraction of container width that triggers a full swipe.",
        },
        {
          name: "onFullSwipe",
          type: "(side: SwipeSide) => void",
          description: "Called when a full swipe fires.",
        },
        {
          name: "onOpenChange",
          type: "(side: SwipeSide) => void",
          description:
            "Called when the revealed side changes. Receives the side or null.",
        },
        {
          name: "Action › variant",
          type: '"default" | "destructive" | "success" | "warning" | "secondary"',
          default: '"default"',
          description: "Color of the action button.",
        },
        {
          name: "Action › closeOnAction",
          type: "boolean",
          default: "true",
          description: "Closes the panel after the action is clicked.",
        },
      ]}
    />
  );
}

function RowActionsButton() {
  const { openSide, open, close } = useSwipeActions();

  return (
    <button
      type="button"
      aria-label="Show actions"
      onPointerDown={(e) => e.stopPropagation()}
      onClick={() => (openSide === "right" ? close() : open("right"))}
      className="shrink-0 rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground"
    >
      <MoreHorizontal className="size-4" />
    </button>
  );
}

function OpenStateDemo() {
  const [side, setSide] = React.useState<SwipeSide>(null);

  return (
    <div className="w-full max-w-sm space-y-2">
      <SwipeActions onOpenChange={setSide} className="rounded-xl border">
        <SwipeActions.Left>
          <SwipeActions.Action variant="warning" aria-label="Pin">
            <Pin />
            Pin
          </SwipeActions.Action>
        </SwipeActions.Left>
        <SwipeActions.Right>
          <SwipeActions.Action variant="secondary" aria-label="Archive">
            <Archive />
            Archive
          </SwipeActions.Action>
        </SwipeActions.Right>
        <SwipeActions.Content className="bg-background px-4 py-3">
          <p className="text-sm font-medium">Invoice INV-2041</p>
          <p className="text-xs text-muted-foreground">
            Northwind Traders, due March 14
          </p>
        </SwipeActions.Content>
      </SwipeActions>
      <p className="text-xs text-muted-foreground">
        {side ? `Showing ${side} actions` : "Closed"}
      </p>
    </div>
  );
}
