import { Button, Toaster, toast } from "@rinci-labs/ui";
import { ComponentDoc } from "../../component-doc";

export function ToastPage() {
  return (
    <>
      <ComponentDoc
        name="Toast"
        description="Short-lived notifications built on Sonner."
        examples={[
          {
            title: "Variants",
            description: "Click a button to show each variant.",
            preview: <ToastVariantsDemo />,
            code: `import { toast } from "@rinci-labs/ui";

toast("Notification", { description: "You have a new message." });
toast.success("Saved!", { description: "Your changes have been saved." });
toast.error("Error", { description: "Something went wrong." });
toast.warning("Warning", { description: "Check your input." });`,
          },
          {
            title: "With action",
            description: "Add a button with the action option.",
            preview: <ToastActionDemo />,
            code: `toast("File deleted", {
  description: "report-q4.pdf has been moved to trash.",
  action: { label: "Undo", onClick: () => console.log("Undo") },
});`,
          },
          {
            title: "Promise",
            description: "Shows loading, then success or error.",
            preview: <ToastPromiseDemo />,
            code: `toast.promise(saveData(), {
  loading: "Saving…",
  success: "Saved successfully!",
  error: "Failed to save.",
});`,
          },
          {
            title: "Setup",
            description:
              "Add <Toaster /> once at the app root, then call toast() anywhere.",
            preview: (
              <div className="w-full max-w-sm rounded-lg border bg-muted/30 p-4 font-mono text-xs leading-relaxed text-muted-foreground">
                {"// main.tsx or App.tsx"}
                <br />
                {'import { Toaster } from "@rinci-labs/ui";'}
                <br />
                <br />
                {"export default function App() {"}
                <br />
                {"  return ("}
                <br />
                {"    <>"}
                <br />
                {"      <YourRoutes />"}
                <br />
                {"      <Toaster />"}
                <br />
                {"    </>"}
                <br />
                {"  );"}
                <br />
                {"}"}
              </div>
            ),
            code: `import { Toaster, toast } from "@rinci-labs/ui";

// Place once at the root:
<Toaster />

// Call from anywhere:
toast.success("Done!");`,
            centered: false,
          },
          {
            title: "Confirm",
            description: "toast.confirm adds a confirm and a cancel button.",
            preview: <ToastConfirmDemo />,
            code: `toast.confirm("Sign out of all devices?", {
  description: "You will need to sign in again on each one.",
  confirmLabel: "Sign out",
  onConfirm: () => toast.success("Signed out on all devices"),
});`,
          },
          {
            title: "Loading update",
            description: "Pass the same id to replace a loading toast.",
            preview: <ToastUpdateDemo />,
            code: `const id = toast.loading("Uploading invoice.pdf…");

setTimeout(() => {
  toast.success("Upload complete", {
    id,
    description: "invoice.pdf, 248 KB",
  });
}, 1500);`,
          },
          {
            title: "Persistent",
            description:
              "An infinite duration keeps the toast until dismissed.",
            preview: <ToastPersistentDemo />,
            code: `toast("A new version is available", {
  description: "Refresh to get the latest fixes.",
  duration: Infinity,
  closeButton: true,
  action: {
    label: "Refresh",
    onClick: () => toast.success("You are on the latest version"),
  },
});`,
          },
        ]}
        props={[
          {
            name: "toast(message, options?)",
            type: "function",
            description: "Default (info) toast.",
          },
          {
            name: "toast.success / .error / .warning / .info",
            type: "function",
            description: "Semantic variant helpers.",
          },
          {
            name: "toast.promise(promise, messages)",
            type: "function",
            description: "Shows loading, then success or error.",
          },
          {
            name: "options.description",
            type: "string",
            description: "Secondary text below the title.",
          },
          {
            name: "options.duration",
            type: "number",
            default: "4000",
            description: "Auto-dismiss delay in milliseconds.",
          },
          {
            name: "options.action",
            type: "{ label: string; onClick: () => void }",
            description: "Inline action button.",
          },
        ]}
      />
      <Toaster />
    </>
  );
}

function ToastVariantsDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          toast("Notification", {
            description: "You have a new message in your inbox.",
          })
        }
      >
        Default
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          toast.success("Saved!", {
            description: "Your changes have been saved successfully.",
          })
        }
      >
        Success
      </Button>
      <Button
        variant="destructive"
        size="sm"
        onClick={() =>
          toast.error("Error", {
            description: "Something went wrong. Please try again.",
          })
        }
      >
        Error
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          toast.warning("Warning", {
            description: "Please review your input before submitting.",
          })
        }
      >
        Warning
      </Button>
    </div>
  );
}

function ToastActionDemo() {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() =>
        toast("File deleted", {
          description: "report-q4.pdf has been moved to trash.",
          action: {
            label: "Undo",
            onClick: () =>
              toast("Restored", { description: "File restored successfully." }),
          },
        })
      }
    >
      Delete file
    </Button>
  );
}

function ToastPromiseDemo() {
  const fakeAsync = () => new Promise<void>((res) => setTimeout(res, 1500));
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() =>
        toast.promise(fakeAsync(), {
          loading: "Saving changes…",
          success: "Changes saved!",
          error: "Failed to save.",
        })
      }
    >
      Save with promise
    </Button>
  );
}

function ToastConfirmDemo() {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() =>
        toast.confirm("Sign out of all devices?", {
          description: "You will need to sign in again on each one.",
          confirmLabel: "Sign out",
          onConfirm: () => toast.success("Signed out on all devices"),
        })
      }
    >
      Sign out everywhere
    </Button>
  );
}

function ToastUpdateDemo() {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => {
        const id = toast.loading("Uploading invoice.pdf…");

        setTimeout(() => {
          toast.success("Upload complete", {
            id,
            description: "invoice.pdf, 248 KB",
          });
        }, 1500);
      }}
    >
      Upload invoice
    </Button>
  );
}

function ToastPersistentDemo() {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() =>
        toast("A new version is available", {
          description: "Refresh to get the latest fixes.",
          duration: Infinity,
          closeButton: true,
          action: {
            label: "Refresh",
            onClick: () => toast.success("You are on the latest version"),
          },
        })
      }
    >
      Show update notice
    </Button>
  );
}
