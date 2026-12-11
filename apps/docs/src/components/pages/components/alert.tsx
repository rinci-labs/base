import { Alert } from "@rinci-labs/ui";
import { AlertCircle, AlertTriangle, CheckCircle, Info } from "lucide-react";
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
