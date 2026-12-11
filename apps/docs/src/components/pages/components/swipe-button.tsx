import { SwipeButton } from "@rinci-labs/ui";
import { ChevronRight } from "lucide-react";
import * as React from "react";
import { ComponentDoc } from "../../component-doc";

const DEMO_WRAP = "w-full max-w-xs";

function SwipeDemo({
  label,
  successLabel = "Confirmed",
  variant,
  ...props
}: React.ComponentProps<typeof SwipeButton> & {
  label: string;
  successLabel?: string;
  variant?: React.ComponentProps<typeof SwipeButton.Thumb>["variant"];
}) {
  return (
    <SwipeButton className={DEMO_WRAP} {...props}>
      <SwipeButton.Fill />
      <SwipeButton.Track>{label}</SwipeButton.Track>
      <SwipeButton.Overlay>{successLabel}</SwipeButton.Overlay>
      <SwipeButton.Thumb {...(variant ? { variant } : {})}>
        <ChevronRight className="size-5" aria-hidden="true" />
      </SwipeButton.Thumb>
    </SwipeButton>
  );
}

export function SwipeButtonPage() {
  return (
    <ComponentDoc
      name="Swipe Button"
      description="Confirm an action by dragging a thumb across a track."
      examples={[
        {
          title: "Default",
          description:
            "Drag the thumb right, or use arrow keys, Space, or Enter.",
          preview: <SwipeDemo label="Swipe to confirm" onSuccess={() => {}} />,
          code: `import { SwipeButton } from "@rinci-labs/ui";
import { ChevronRight } from "lucide-react";

<SwipeButton onSuccess={() => console.log("confirmed!")} className="w-72">
  <SwipeButton.Fill />
  <SwipeButton.Track>Swipe to confirm</SwipeButton.Track>
  <SwipeButton.Overlay>Confirmed</SwipeButton.Overlay>
  <SwipeButton.Thumb>
    <ChevronRight className="size-5" />
  </SwipeButton.Thumb>
</SwipeButton>`,
        },
        {
          title: "Variants",
          description: "Four thumb colors.",
          preview: <VariantsDemo />,
          centered: false,
          code: `<SwipeButton onSuccess={onDelete} className="w-72">
  <SwipeButton.Fill />
  <SwipeButton.Track>Swipe to delete</SwipeButton.Track>
  <SwipeButton.Overlay>Deleted</SwipeButton.Overlay>
  <SwipeButton.Thumb variant="destructive">
    <ChevronRight className="size-5" />
  </SwipeButton.Thumb>
</SwipeButton>`,
        },
        {
          title: "Hold to confirm",
          description: "hold={1000} requires a 1 second hold at the threshold.",
          preview: (
            <SwipeDemo
              label="Swipe + hold to confirm"
              successLabel="Deleted"
              variant="destructive"
              hold={1000}
              onSuccess={() => {}}
            />
          ),
          code: `<SwipeButton hold={1000} onSuccess={handleDelete}>
  ...
</SwipeButton>`,
        },
        {
          title: "Persist on success",
          description: "resetOnSuccess={false} keeps the thumb at the end.",
          preview: (
            <SwipeDemo
              label="Swipe to confirm"
              variant="success"
              resetOnSuccess={false}
              onSuccess={() => {}}
            />
          ),
          code: `<SwipeButton resetOnSuccess={false} onSuccess={onConfirm}>
  ...
</SwipeButton>`,
        },
        {
          title: "Disabled",
          preview: (
            <SwipeDemo label="Swipe to confirm" disabled onSuccess={() => {}} />
          ),
          code: `<SwipeButton disabled>...</SwipeButton>`,
        },
        {
          title: "Callbacks",
          description: "onSuccess and onFail update a status line.",
          preview: <TransferDemo />,
          code: `const [status, setStatus] = React.useState("Swipe to send $250.00 to Maya Chen.");

<SwipeButton
  onSuccess={() => setStatus("Transfer sent.")}
  onFail={() => setStatus("Released early. Nothing was sent.")}
>
  <SwipeButton.Fill />
  <SwipeButton.Track>Swipe to send</SwipeButton.Track>
  <SwipeButton.Overlay>Sent</SwipeButton.Overlay>
  <SwipeButton.Thumb>
    <ChevronRight className="size-5" />
  </SwipeButton.Thumb>
</SwipeButton>

<p>{status}</p>`,
        },
        {
          title: "Progress value",
          description:
            "Progress passes the swipe percentage to a render function.",
          preview: (
            <SwipeButton className={DEMO_WRAP} onSuccess={() => {}}>
              <SwipeButton.Fill />
              <SwipeButton.Track>Swipe to unlock</SwipeButton.Track>
              <SwipeButton.Overlay>Unlocked</SwipeButton.Overlay>
              <SwipeButton.Thumb>
                <SwipeButton.Progress>
                  {(progress) =>
                    progress > 0 ? (
                      <span className="text-xs font-semibold tabular-nums">
                        {Math.round(progress)}
                      </span>
                    ) : (
                      <ChevronRight className="size-5" aria-hidden="true" />
                    )
                  }
                </SwipeButton.Progress>
              </SwipeButton.Thumb>
            </SwipeButton>
          ),
          code: `<SwipeButton onSuccess={onUnlock}>
  <SwipeButton.Fill />
  <SwipeButton.Track>Swipe to unlock</SwipeButton.Track>
  <SwipeButton.Overlay>Unlocked</SwipeButton.Overlay>
  <SwipeButton.Thumb>
    <SwipeButton.Progress>
      {(progress) =>
        progress > 0 ? (
          <span className="text-xs font-semibold tabular-nums">
            {Math.round(progress)}
          </span>
        ) : (
          <ChevronRight className="size-5" />
        )
      }
    </SwipeButton.Progress>
  </SwipeButton.Thumb>
</SwipeButton>`,
        },
      ]}
      props={[
        {
          name: "onSuccess",
          type: "() => void",
          description: "Fired when the swipe, and the hold if set, completes.",
        },
        {
          name: "onFail",
          type: "() => void",
          description: "Fired when the thumb is released before the threshold.",
        },
        {
          name: "threshold",
          type: "number",
          default: "0.85",
          description:
            "Fraction of track width (0 to 1) that triggers success.",
        },
        {
          name: "hold",
          type: "number",
          default: "0",
          description:
            "Milliseconds to hold at the threshold. 0 fires at once.",
        },
        {
          name: "resetOnSuccess",
          type: "boolean",
          default: "true",
          description: "Returns the thumb to the start after success.",
        },
        {
          name: "resetDelay",
          type: "number",
          default: "800",
          description: "Milliseconds the success state shows before the reset.",
        },
        {
          name: "reverseSwipe",
          type: "boolean",
          default: "false",
          description: "Swipe right-to-left instead of left-to-right.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Prevents interaction.",
        },
        {
          name: "SwipeButton.Thumb variant",
          type: '"default" | "destructive" | "success" | "warning"',
          default: '"default"',
          description: "Color of the thumb.",
        },
      ]}
    />
  );
}

function VariantsDemo() {
  return (
    <div className="flex w-full flex-col gap-4">
      <SwipeDemo
        label="Swipe to confirm"
        variant="default"
        onSuccess={() => {}}
      />
      <SwipeDemo
        label="Swipe to delete"
        successLabel="Deleted"
        variant="destructive"
        onSuccess={() => {}}
      />
      <SwipeDemo
        label="Swipe to approve"
        successLabel="Approved"
        variant="success"
        onSuccess={() => {}}
      />
      <SwipeDemo
        label="Swipe with caution"
        successLabel="Done"
        variant="warning"
        onSuccess={() => {}}
      />
    </div>
  );
}

function TransferDemo() {
  const [status, setStatus] = React.useState(
    "Swipe to send $250.00 to Maya Chen.",
  );

  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <SwipeButton
        onSuccess={() => setStatus("Transfer sent.")}
        onFail={() => setStatus("Released early. Nothing was sent.")}
      >
        <SwipeButton.Fill />
        <SwipeButton.Track>Swipe to send</SwipeButton.Track>
        <SwipeButton.Overlay>Sent</SwipeButton.Overlay>
        <SwipeButton.Thumb>
          <ChevronRight className="size-5" aria-hidden="true" />
        </SwipeButton.Thumb>
      </SwipeButton>
      <p className="text-center text-xs text-muted-foreground">{status}</p>
    </div>
  );
}
