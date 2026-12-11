import {
  Button,
  Card,
  Checkbox,
  Input,
  Label,
  Separator,
} from "@rinci-labs/ui";
import { Github } from "lucide-react";

export function SignIn() {
  return (
    <Card className="mx-auto w-full max-w-sm">
      <Card.Header>
        <Card.Title>Sign in</Card.Title>
        <Card.Description>
          Use your work email to open the dashboard.
        </Card.Description>
      </Card.Header>
      <Card.Content>
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-1.5">
            <Label htmlFor="sign-in-email">Email</Label>
            <Input
              id="sign-in-email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
            />
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label htmlFor="sign-in-password">Password</Label>
              <a
                href="#reset"
                className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                Forgot password?
              </a>
            </div>
            <Input
              id="sign-in-password"
              type="password"
              autoComplete="current-password"
            />
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="sign-in-remember" defaultChecked />
            <Label htmlFor="sign-in-remember">Keep me signed in</Label>
          </div>
          <Button type="submit" className="w-full">
            Sign in
          </Button>
        </form>
        <div className="my-4 flex items-center gap-3">
          <Separator className="flex-1" />
          <span className="text-xs text-muted-foreground">or</span>
          <Separator className="flex-1" />
        </div>
        <Button variant="outline" className="w-full" leftIcon={<Github />}>
          Continue with GitHub
        </Button>
      </Card.Content>
    </Card>
  );
}
