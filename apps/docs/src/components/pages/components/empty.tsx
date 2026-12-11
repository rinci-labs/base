import { Button, Empty } from "@rinci-labs/ui";
import {
  BookOpen,
  CloudOff,
  CreditCard,
  FolderPlus,
  Inbox,
  Plus,
  RotateCw,
  SearchX,
} from "lucide-react";
import { ComponentDoc } from "../../component-doc";

export function EmptyPage() {
  return (
    <ComponentDoc
      name="Empty"
      description="Placeholder for a list, table or panel with nothing in it."
      examples={[
        {
          title: "Default",
          description: "Nothing yet, with a way forward.",
          preview: (
            <Empty variant="dashed" className="max-w-md">
              <Empty.Icon>
                <Inbox />
              </Empty.Icon>
              <Empty.Title>No messages</Empty.Title>
              <Empty.Description>
                When someone writes to your inbox, their message will show up
                here.
              </Empty.Description>
              <Empty.Actions>
                <Button size="sm" leftIcon={<Plus />}>
                  New message
                </Button>
                <Button size="sm" variant="outline">
                  Import
                </Button>
              </Empty.Actions>
            </Empty>
          ),
          code: `<Empty variant="dashed">
  <Empty.Icon><Inbox /></Empty.Icon>
  <Empty.Title>No messages</Empty.Title>
  <Empty.Description>
    When someone writes to your inbox, their message will show up here.
  </Empty.Description>
  <Empty.Actions>
    <Button size="sm" leftIcon={<Plus />}>New message</Button>
  </Empty.Actions>
</Empty>`,
        },
        {
          title: "No results",
          description: "A compact, borderless variant for filtered views.",
          preview: (
            <Empty size="sm" className="max-w-md">
              <Empty.Icon>
                <SearchX />
              </Empty.Icon>
              <Empty.Title>No matches</Empty.Title>
              <Empty.Description>
                Try a shorter query or clear your filters.
              </Empty.Description>
            </Empty>
          ),
          code: `<Empty size="sm">
  <Empty.Icon><SearchX /></Empty.Icon>
  <Empty.Title>No matches</Empty.Title>
  <Empty.Description>Try a shorter query or clear your filters.</Empty.Description>
</Empty>`,
        },
        {
          title: "Bordered",
          description: "A card surface for panels and settings sections.",
          preview: (
            <Empty variant="bordered" className="max-w-md">
              <Empty.Icon>
                <CreditCard />
              </Empty.Icon>
              <Empty.Title>No payment method</Empty.Title>
              <Empty.Description>
                Add a card to keep your plan active when the trial ends.
              </Empty.Description>
              <Empty.Actions>
                <Button size="sm">Add card</Button>
              </Empty.Actions>
            </Empty>
          ),
          code: `<Empty variant="bordered">
  <Empty.Icon><CreditCard /></Empty.Icon>
  <Empty.Title>No payment method</Empty.Title>
  <Empty.Description>
    Add a card to keep your plan active when the trial ends.
  </Empty.Description>
  <Empty.Actions>
    <Button size="sm">Add card</Button>
  </Empty.Actions>
</Empty>`,
        },
        {
          title: "First run",
          description: 'size="lg" for a page with nothing in it yet.',
          preview: (
            <Empty variant="dashed" size="lg" className="max-w-md">
              <Empty.Icon>
                <FolderPlus />
              </Empty.Icon>
              <Empty.Title>Create your first project</Empty.Title>
              <Empty.Description>
                Projects keep tasks, files and team discussions in one place.
              </Empty.Description>
              <Empty.Actions>
                <Button leftIcon={<Plus />}>New project</Button>
                <Button variant="ghost" leftIcon={<BookOpen />}>
                  Read the guide
                </Button>
              </Empty.Actions>
            </Empty>
          ),
          code: `<Empty variant="dashed" size="lg">
  <Empty.Icon><FolderPlus /></Empty.Icon>
  <Empty.Title>Create your first project</Empty.Title>
  <Empty.Description>
    Projects keep tasks, files and team discussions in one place.
  </Empty.Description>
  <Empty.Actions>
    <Button leftIcon={<Plus />}>New project</Button>
    <Button variant="ghost" leftIcon={<BookOpen />}>Read the guide</Button>
  </Empty.Actions>
</Empty>`,
        },
        {
          title: "Load error",
          description: "Tint the icon and offer a retry.",
          preview: (
            <Empty variant="bordered" size="sm" className="max-w-md">
              <Empty.Icon className="border-destructive/20 bg-destructive/10 text-destructive">
                <CloudOff />
              </Empty.Icon>
              <Empty.Title>Could not load invoices</Empty.Title>
              <Empty.Description>
                Check your connection and try again.
              </Empty.Description>
              <Empty.Actions>
                <Button size="sm" variant="outline" leftIcon={<RotateCw />}>
                  Try again
                </Button>
              </Empty.Actions>
            </Empty>
          ),
          code: `<Empty variant="bordered" size="sm">
  <Empty.Icon className="border-destructive/20 bg-destructive/10 text-destructive">
    <CloudOff />
  </Empty.Icon>
  <Empty.Title>Could not load invoices</Empty.Title>
  <Empty.Description>Check your connection and try again.</Empty.Description>
  <Empty.Actions>
    <Button size="sm" variant="outline" leftIcon={<RotateCw />}>Try again</Button>
  </Empty.Actions>
</Empty>`,
        },
      ]}
      props={[
        {
          name: "variant",
          type: '"plain" | "bordered" | "dashed"',
          default: '"plain"',
          description: "Container chrome.",
        },
        {
          name: "size",
          type: '"sm" | "default" | "lg"',
          default: '"default"',
          description: "Padding and inner spacing.",
        },
        {
          name: "Empty.Icon",
          type: "React.ReactNode",
          description: "Circular icon well. Pass a single icon as its child.",
        },
        {
          name: "Empty.Title",
          type: "React.ReactNode",
          description: "Short headline.",
        },
        {
          name: "Empty.Description",
          type: "React.ReactNode",
          description: "One or two lines of supporting copy.",
        },
        {
          name: "Empty.Actions",
          type: "React.ReactNode",
          description: "Centred row of buttons.",
        },
      ]}
    />
  );
}
