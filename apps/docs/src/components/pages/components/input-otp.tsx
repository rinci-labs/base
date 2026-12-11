import { Button, InputOtp, Label } from "@rinci-labs/ui";
import { useEffect, useState } from "react";
import { ComponentDoc } from "../../component-doc";

function OtpDemo() {
  const [value, setValue] = useState("");
  const [completed, setCompleted] = useState<string | null>(null);

  return (
    <div className="flex flex-col items-center gap-3">
      <InputOtp
        value={value}
        onValueChange={setValue}
        onComplete={setCompleted}
      />
      <p className="text-xs text-muted-foreground">
        {completed ? `Submitted ${completed}` : "Enter the 6-digit code"}
      </p>
    </div>
  );
}

function VerifyDemo() {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<"idle" | "wrong" | "verified">("idle");

  return (
    <form
      className="flex flex-col items-center gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setStatus(code === "424242" ? "verified" : "wrong");
      }}
    >
      <Label>Verification code</Label>
      <InputOtp
        value={code}
        onValueChange={(next) => {
          setCode(next);
          setStatus("idle");
        }}
        error={status === "wrong"}
      />
      <p
        className={
          status === "wrong"
            ? "text-xs text-destructive"
            : "text-xs text-muted-foreground"
        }
      >
        {status === "wrong" && "That code did not match. Try 424242."}
        {status === "verified" && "Email verified"}
        {status === "idle" && "We sent a code to maya@acme.co"}
      </p>
      <Button type="submit" size="sm" disabled={code.length < 6}>
        Verify email
      </Button>
    </form>
  );
}

function PendingDemo() {
  const [pin, setPin] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!pending) return;
    const timer = setTimeout(() => {
      setPending(false);
      setPin("");
    }, 1500);
    return () => clearTimeout(timer);
  }, [pending]);

  return (
    <div className="flex flex-col items-center gap-3">
      <InputOtp
        length={4}
        mask
        value={pin}
        onValueChange={setPin}
        onComplete={() => setPending(true)}
        disabled={pending}
      />
      <p className="text-xs text-muted-foreground">
        {pending ? "Checking PIN…" : "Enter your 4-digit PIN"}
      </p>
    </div>
  );
}

export function InputOtpPage() {
  return (
    <ComponentDoc
      name="Input OTP"
      description="One-time-code field with paste, arrow key and autofill support."
      examples={[
        {
          title: "Default",
          description:
            "Six numeric slots. A pasted code fills the slots that follow.",
          preview: <OtpDemo />,
          code: `const [value, setValue] = useState("");

<InputOtp value={value} onValueChange={setValue} onComplete={submit} />`,
        },
        {
          title: "Grouped",
          description: "A divider every N slots for longer codes.",
          preview: <InputOtp length={6} groupSize={3} defaultValue="12" />,
          code: `<InputOtp length={6} groupSize={3} />`,
        },
        {
          title: "Variations",
          preview: (
            <div className="flex flex-col items-start gap-5">
              <div className="flex flex-col gap-2">
                <Label>Alphanumeric, 4 slots</Label>
                <InputOtp length={4} pattern="alphanumeric" size="sm" />
              </div>
              <div className="flex flex-col gap-2">
                <Label>Masked</Label>
                <InputOtp length={4} mask defaultValue="1234" />
              </div>
              <div className="flex flex-col gap-2">
                <Label>Invalid</Label>
                <InputOtp length={4} error defaultValue="99" />
              </div>
            </div>
          ),
          code: `<InputOtp length={4} pattern="alphanumeric" size="sm" />
<InputOtp length={4} mask />
<InputOtp length={4} error />`,
          centered: false,
        },
        {
          title: "Sizes",
          description: "size sets the slot dimensions and text scale.",
          preview: (
            <div className="flex flex-col items-start gap-4">
              <InputOtp length={4} size="sm" defaultValue="4821" />
              <InputOtp length={4} defaultValue="4821" />
              <InputOtp length={4} size="lg" defaultValue="4821" />
            </div>
          ),
          code: `<InputOtp length={4} size="sm" defaultValue="4821" />
<InputOtp length={4} defaultValue="4821" />
<InputOtp length={4} size="lg" defaultValue="4821" />`,
        },
        {
          title: "Verify step",
          description: "Set error on a wrong code and clear it on edit.",
          preview: <VerifyDemo />,
          code: `const [code, setCode] = useState("");
const [status, setStatus] = useState<"idle" | "wrong" | "verified">("idle");

<form
  onSubmit={(event) => {
    event.preventDefault();
    setStatus(code === "424242" ? "verified" : "wrong");
  }}
>
  <Label>Verification code</Label>
  <InputOtp
    value={code}
    onValueChange={(next) => {
      setCode(next);
      setStatus("idle");
    }}
    error={status === "wrong"}
  />
  <p
    className={
      status === "wrong"
        ? "text-xs text-destructive"
        : "text-xs text-muted-foreground"
    }
  >
    {status === "wrong" && "That code did not match. Try 424242."}
    {status === "verified" && "Email verified"}
    {status === "idle" && "We sent a code to maya@acme.co"}
  </p>
  <Button type="submit" size="sm" disabled={code.length < 6}>
    Verify email
  </Button>
</form>`,
        },
        {
          title: "Pending state",
          description: "Disable the slots while the code is being checked.",
          preview: <PendingDemo />,
          code: `const [pin, setPin] = useState("");
const [pending, setPending] = useState(false);

useEffect(() => {
  if (!pending) return;
  const timer = setTimeout(() => {
    setPending(false);
    setPin("");
  }, 1500);
  return () => clearTimeout(timer);
}, [pending]);

<InputOtp
  length={4}
  mask
  value={pin}
  onValueChange={setPin}
  onComplete={() => setPending(true)}
  disabled={pending}
/>
<p className="text-xs text-muted-foreground">
  {pending ? "Checking PIN…" : "Enter your 4-digit PIN"}
</p>`,
        },
      ]}
      props={[
        {
          name: "length",
          type: "number",
          default: "6",
          description: "Number of slots.",
        },
        {
          name: "value / defaultValue",
          type: "string",
          description: "Controlled and uncontrolled value.",
        },
        {
          name: "onValueChange",
          type: "(value: string) => void",
          description: "Fired on every edit.",
        },
        {
          name: "onComplete",
          type: "(value: string) => void",
          description: "Fired once when all slots are filled.",
        },
        {
          name: "pattern",
          type: '"numeric" | "alphanumeric"',
          default: '"numeric"',
          description: "Which characters are accepted.",
        },
        {
          name: "mask",
          type: "boolean",
          default: "false",
          description: "Obscure filled slots.",
        },
        {
          name: "groupSize",
          type: "number",
          description: "Insert a visual divider every N slots.",
        },
        {
          name: "size",
          type: '"sm" | "default" | "lg"',
          default: '"default"',
          description: "Slot dimensions.",
        },
        {
          name: "error",
          type: "boolean",
          default: "false",
          description: "Mark every slot invalid.",
        },
        {
          name: "name",
          type: "string",
          description:
            "Renders a hidden input so the value submits with a form.",
        },
      ]}
    />
  );
}
