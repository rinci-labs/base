import { Alert, Button } from "@rinci-labs/ui";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle,
  Download,
  Info,
  X,
} from "lucide-react";
import * as React from "react";
import { ComponentDoc } from "../../component-doc";

export function AlertPage() {
  return (
    <ComponentDoc
      name="Alert"
      description="Inline message for info, success, warning, and error states."
      examples={[
        {
          title: "Variants",
          description: "Default, success, warning, and destructive.",
          preview: (
            <div className="w-full max-w-lg space-y-3">
              <Alert>
                <Alert.Icon>
                  <Info className="h-4 w-4" />
                </Alert.Icon>
                <Alert.Body>
                  <Alert.Title>Information</Alert.Title>
                  <Alert.Description>
                    Your session expires in 30 minutes.
                  </Alert.Description>
                </Alert.Body>
              </Alert>

              <Alert variant="success">
                <Alert.Icon>
                  <CheckCircle className="h-4 w-4" />
                </Alert.Icon>
                <Alert.Body>
                  <Alert.Title>Changes saved</Alert.Title>
                  <Alert.Description>
                    Your profile has been updated successfully.
                  </Alert.Description>
                </Alert.Body>
              </Alert>

              <Alert variant="warning">
                <Alert.Icon>
                  <AlertTriangle className="h-4 w-4" />
                </Alert.Icon>
                <Alert.Body>
                  <Alert.Title>Approaching limit</Alert.Title>
                  <Alert.Description>
                    You've used 90% of your storage quota.
                  </Alert.Description>
                </Alert.Body>
              </Alert>

              <Alert variant="destructive">
                <Alert.Icon>
                  <AlertCircle className="h-4 w-4" />
                </Alert.Icon>
                <Alert.Body>
                  <Alert.Title>Payment failed</Alert.Title>
                  <Alert.Description>
                    Please update your billing information.
                  </Alert.Description>
                </Alert.Body>
              </Alert>
            </div>
          ),
          code: `<Alert>
  <Alert.Icon><Info className="h-4 w-4" /></Alert.Icon>
  <Alert.Body>
    <Alert.Title>Information</Alert.Title>
    <Alert.Description>Your session expires in 30 minutes.</Alert.Description>
  </Alert.Body>
</Alert>

<Alert variant="success">
  <Alert.Icon><CheckCircle className="h-4 w-4" /></Alert.Icon>
  <Alert.Body>
    <Alert.Title>Changes saved</Alert.Title>
    <Alert.Description>Your profile has been updated successfully.</Alert.Description>
  </Alert.Body>
</Alert>

<Alert variant="warning">
  <Alert.Icon><AlertTriangle className="h-4 w-4" /></Alert.Icon>
  <Alert.Body>
    <Alert.Title>Approaching limit</Alert.Title>
    <Alert.Description>You've used 90% of your storage quota.</Alert.Description>
  </Alert.Body>
</Alert>

<Alert variant="destructive">
  <Alert.Icon><AlertCircle className="h-4 w-4" /></Alert.Icon>
  <Alert.Body>
    <Alert.Title>Payment failed</Alert.Title>
    <Alert.Description>Please update your billing information.</Alert.Description>
  </Alert.Body>
</Alert>`,
          centered: false,
        },
        {
          title: "Without icon",
          description: "Omit Alert.Icon and the body fills the width.",
          preview: (
            <div className="w-full max-w-lg space-y-3">
              <Alert variant="warning">
                <Alert.Body>
                  <Alert.Title>Scheduled maintenance</Alert.Title>
                  <Alert.Description>
                    The platform will be unavailable on Sunday from 2:00–4:00 AM
                    UTC.
                  </Alert.Description>
                </Alert.Body>
              </Alert>
              <Alert variant="destructive">
                <Alert.Body>
                  <Alert.Title>Account suspended</Alert.Title>
                  <Alert.Description>
                    Contact support to restore access to your account.
                  </Alert.Description>
                </Alert.Body>
              </Alert>
            </div>
          ),
          code: `<Alert variant="warning">
  <Alert.Body>
    <Alert.Title>Scheduled maintenance</Alert.Title>
    <Alert.Description>
      The platform will be unavailable on Sunday from 2:00–4:00 AM UTC.
    </Alert.Description>
  </Alert.Body>
</Alert>`,
          centered: false,
        },
        {
          title: "With actions",
          description: "Buttons sit under the description in Alert.Body.",
          preview: (
            <Alert className="w-full max-w-lg">
              <Alert.Icon>
                <Download className="h-4 w-4" />
              </Alert.Icon>
              <Alert.Body>
                <Alert.Title>Update available</Alert.Title>
                <Alert.Description>
                  Version 2.4 adds offline mode and faster sync.
                </Alert.Description>
                <div className="mt-2 flex gap-2">
                  <Button size="sm">Restart now</Button>
                  <Button size="sm" variant="ghost">
                    Later
                  </Button>
                </div>
              </Alert.Body>
            </Alert>
          ),
          code: `<Alert>
  <Alert.Icon><Download className="h-4 w-4" /></Alert.Icon>
  <Alert.Body>
    <Alert.Title>Update available</Alert.Title>
    <Alert.Description>
      Version 2.4 adds offline mode and faster sync.
    </Alert.Description>
    <div className="mt-2 flex gap-2">
      <Button size="sm">Restart now</Button>
      <Button size="sm" variant="ghost">Later</Button>
    </div>
  </Alert.Body>
</Alert>`,
          centered: false,
        },
        {
          title: "Dismissible",
          description:
            "A close button after the body, with visibility in state.",
          preview: <DismissibleAlert />,
          code: `const [visible, setVisible] = React.useState(true);

{visible ? (
  <Alert variant="success">
    <Alert.Icon><CheckCircle className="h-4 w-4" /></Alert.Icon>
    <Alert.Body>
      <Alert.Title>Invite sent</Alert.Title>
      <Alert.Description>
        maya@example.com will get an email with a join link.
      </Alert.Description>
    </Alert.Body>
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label="Dismiss"
      className="-my-1 -mr-1 shrink-0"
      onClick={() => setVisible(false)}
    >
      <X />
    </Button>
  </Alert>
) : (
  <Button variant="outline" size="sm" onClick={() => setVisible(true)}>
    Show alert again
  </Button>
)}`,
          centered: false,
        },
        {
          title: "Error list",
          description: "Alert.Description takes a list, here for form errors.",
          preview: (
            <Alert variant="destructive" className="w-full max-w-lg">
              <Alert.Icon>
                <AlertCircle className="h-4 w-4" />
              </Alert.Icon>
              <Alert.Body>
                <Alert.Title>2 fields need attention</Alert.Title>
                <Alert.Description>
                  <ul className="list-disc space-y-1 pl-4">
                    <li>Enter a valid email address.</li>
                    <li>Password must be at least 12 characters.</li>
                  </ul>
                </Alert.Description>
              </Alert.Body>
            </Alert>
          ),
          code: `<Alert variant="destructive">
  <Alert.Icon><AlertCircle className="h-4 w-4" /></Alert.Icon>
  <Alert.Body>
    <Alert.Title>2 fields need attention</Alert.Title>
    <Alert.Description>
      <ul className="list-disc space-y-1 pl-4">
        <li>Enter a valid email address.</li>
        <li>Password must be at least 12 characters.</li>
      </ul>
    </Alert.Description>
  </Alert.Body>
</Alert>`,
          centered: false,
        },
      ]}
      props={[
        {
          name: "variant",
          type: '"default" | "success" | "warning" | "destructive"',
          default: '"default"',
          description: "Color scheme and meaning.",
        },
        {
          name: "Alert.Icon",
          type: "React.HTMLAttributes<HTMLDivElement>",
          description: "Optional icon slot. Icons render at 16×16 px.",
        },
        {
          name: "Alert.Title",
          type: "React.HTMLAttributes<HTMLHeadingElement>",
          description: "Short bold heading.",
        },
        {
          name: "Alert.Description",
          type: "React.HTMLAttributes<HTMLParagraphElement>",
          description: "Longer supporting text at 90% opacity.",
        },
      ]}
    />
  );
}

function DismissibleAlert() {
  const [visible, setVisible] = React.useState(true);
  return (
    <div className="w-full max-w-lg">
      {visible ? (
        <Alert variant="success">
          <Alert.Icon>
            <CheckCircle className="h-4 w-4" />
          </Alert.Icon>
          <Alert.Body>
            <Alert.Title>Invite sent</Alert.Title>
            <Alert.Description>
              maya@example.com will get an email with a join link.
            </Alert.Description>
          </Alert.Body>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Dismiss"
            className="-my-1 -mr-1 shrink-0"
            onClick={() => setVisible(false)}
          >
            <X />
          </Button>
        </Alert>
      ) : (
        <Button variant="outline" size="sm" onClick={() => setVisible(true)}>
          Show alert again
        </Button>
      )}
    </div>
  );
}
