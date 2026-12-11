import { Avatar, Badge } from "@rinci-labs/ui";
import { Building2, User } from "lucide-react";
import { ComponentDoc } from "../../component-doc";

export function AvatarPage() {
  return (
    <ComponentDoc
      name="Avatar"
      description="User image with fallback initials, in four sizes."
      examples={[
        {
          title: "With image",
          description: "The fallback renders if the image fails or is missing.",
          preview: (
            <div className="flex items-end gap-4">
              {(["sm", "default", "lg", "xl"] as const).map((size) => (
                <div key={size} className="flex flex-col items-center gap-2">
                  <Avatar size={size}>
                    <Avatar.Image
                      src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=128&h=128&fit=crop&crop=face"
                      alt="User avatar"
                    />
                    <Avatar.Fallback>AB</Avatar.Fallback>
                  </Avatar>
                  <span className="text-[11px] text-muted-foreground">
                    {size}
                  </span>
                </div>
              ))}
            </div>
          ),
          code: `{/* sm · default · lg · xl */}
<Avatar size="sm">
  <Avatar.Image src="…" alt="User avatar" />
  <Avatar.Fallback>AB</Avatar.Fallback>
</Avatar>

<Avatar>
  <Avatar.Image src="…" alt="User avatar" />
  <Avatar.Fallback>AB</Avatar.Fallback>
</Avatar>

<Avatar size="lg">
  <Avatar.Image src="…" alt="User avatar" />
  <Avatar.Fallback>AB</Avatar.Fallback>
</Avatar>

<Avatar size="xl">
  <Avatar.Image src="…" alt="User avatar" />
  <Avatar.Fallback>AB</Avatar.Fallback>
</Avatar>`,
        },
        {
          title: "Fallback initials",
          description: "Initials on a muted background when there is no image.",
          preview: (
            <div className="flex items-center gap-3">
              {[
                { initials: "AB", size: "sm" as const },
                { initials: "CD", size: "default" as const },
                { initials: "EF", size: "lg" as const },
                { initials: "GH", size: "xl" as const },
              ].map(({ initials, size }) => (
                <Avatar key={initials} size={size}>
                  <Avatar.Fallback>{initials}</Avatar.Fallback>
                </Avatar>
              ))}
            </div>
          ),
          code: `<Avatar size="sm">
  <Avatar.Fallback>AB</Avatar.Fallback>
</Avatar>

<Avatar>
  <Avatar.Fallback>CD</Avatar.Fallback>
</Avatar>

<Avatar size="lg">
  <Avatar.Fallback>EF</Avatar.Fallback>
</Avatar>`,
        },
        {
          title: "Avatar group",
          description:
            "Overlap avatars with negative margin and a separating ring.",
          preview: (
            <div className="flex -space-x-2">
              {[
                {
                  src: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=64&h=64&fit=crop&crop=face",
                  initials: "AB",
                },
                {
                  src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop&crop=face",
                  initials: "CD",
                },
                {
                  src: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=64&h=64&fit=crop&crop=face",
                  initials: "EF",
                },
                { initials: "+4" },
              ].map(({ src, initials }) => (
                <Avatar key={initials} className="ring-2 ring-background">
                  {src && <Avatar.Image src={src} alt={initials} />}
                  <Avatar.Fallback className="text-[11px]">
                    {initials}
                  </Avatar.Fallback>
                </Avatar>
              ))}
            </div>
          ),
          code: `<div className="flex -space-x-2">
  <Avatar className="ring-2 ring-background">
    <Avatar.Image src="…" alt="Alice" />
    <Avatar.Fallback>AB</Avatar.Fallback>
  </Avatar>
  <Avatar className="ring-2 ring-background">
    <Avatar.Image src="…" alt="Bob" />
    <Avatar.Fallback>CD</Avatar.Fallback>
  </Avatar>
  <Avatar className="ring-2 ring-background">
    <Avatar.Fallback>+4</Avatar.Fallback>
  </Avatar>
</div>`,
        },
        {
          title: "Status dot",
          description: "A wrapper positions a presence dot over the avatar.",
          preview: (
            <div className="flex items-center gap-4">
              <span className="relative inline-flex">
                <Avatar>
                  <Avatar.Image
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop&crop=face"
                    alt="Priya Nair"
                  />
                </Avatar>
                <span className="absolute bottom-0 right-0 size-2.5 rounded-full bg-success ring-2 ring-background">
                  <span className="sr-only">Online</span>
                </span>
              </span>
              <span className="relative inline-flex">
                <Avatar>
                  <Avatar.Fallback>TB</Avatar.Fallback>
                </Avatar>
                <span className="absolute bottom-0 right-0 size-2.5 rounded-full bg-warning ring-2 ring-background">
                  <span className="sr-only">Away</span>
                </span>
              </span>
              <span className="relative inline-flex">
                <Avatar>
                  <Avatar.Fallback>AT</Avatar.Fallback>
                </Avatar>
                <span className="absolute bottom-0 right-0 size-2.5 rounded-full bg-muted-foreground ring-2 ring-background">
                  <span className="sr-only">Offline</span>
                </span>
              </span>
            </div>
          ),
          code: `<span className="relative inline-flex">
  <Avatar>
    <Avatar.Image src="…" alt="Priya Nair" />
  </Avatar>
  <span className="absolute bottom-0 right-0 size-2.5 rounded-full bg-success ring-2 ring-background">
    <span className="sr-only">Online</span>
  </span>
</span>

<span className="relative inline-flex">
  <Avatar>
    <Avatar.Fallback>TB</Avatar.Fallback>
  </Avatar>
  <span className="absolute bottom-0 right-0 size-2.5 rounded-full bg-warning ring-2 ring-background">
    <span className="sr-only">Away</span>
  </span>
</span>

<span className="relative inline-flex">
  <Avatar>
    <Avatar.Fallback>AT</Avatar.Fallback>
  </Avatar>
  <span className="absolute bottom-0 right-0 size-2.5 rounded-full bg-muted-foreground ring-2 ring-background">
    <span className="sr-only">Offline</span>
  </span>
</span>`,
        },
        {
          title: "Icon fallback",
          description: "The fallback takes any node, such as an icon.",
          preview: (
            <div className="flex items-center gap-3">
              <Avatar>
                <Avatar.Fallback>
                  <User className="size-4" />
                </Avatar.Fallback>
              </Avatar>
              <Avatar className="rounded-md">
                <Avatar.Fallback className="rounded-md">
                  <Building2 className="size-4" />
                </Avatar.Fallback>
              </Avatar>
            </div>
          ),
          code: `<Avatar>
  <Avatar.Fallback>
    <User className="size-4" />
  </Avatar.Fallback>
</Avatar>

<Avatar className="rounded-md">
  <Avatar.Fallback className="rounded-md">
    <Building2 className="size-4" />
  </Avatar.Fallback>
</Avatar>`,
        },
        {
          title: "Member list",
          description: "Avatar with a name, an email and a role badge.",
          preview: (
            <ul className="w-full max-w-sm divide-y divide-border rounded-lg border border-border">
              <li className="flex items-center gap-3 px-4 py-3">
                <Avatar>
                  <Avatar.Image
                    src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=64&h=64&fit=crop&crop=face"
                    alt=""
                  />
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">Daniel Reyes</p>
                  <p className="truncate text-xs text-muted-foreground">
                    daniel@example.com
                  </p>
                </div>
                <Badge>Owner</Badge>
              </li>
              <li className="flex items-center gap-3 px-4 py-3">
                <Avatar>
                  <Avatar.Image
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop&crop=face"
                    alt=""
                  />
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">Priya Nair</p>
                  <p className="truncate text-xs text-muted-foreground">
                    priya@example.com
                  </p>
                </div>
                <Badge variant="secondary">Admin</Badge>
              </li>
              <li className="flex items-center gap-3 px-4 py-3">
                <Avatar>
                  <Avatar.Fallback>TB</Avatar.Fallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">Tom Becker</p>
                  <p className="truncate text-xs text-muted-foreground">
                    tom@example.com
                  </p>
                </div>
                <Badge variant="secondary">Member</Badge>
              </li>
            </ul>
          ),
          code: `<ul className="divide-y divide-border rounded-lg border border-border">
  <li className="flex items-center gap-3 px-4 py-3">
    <Avatar>
      <Avatar.Image src="…" alt="" />
    </Avatar>
    <div className="min-w-0 flex-1">
      <p className="truncate text-sm font-medium">Daniel Reyes</p>
      <p className="truncate text-xs text-muted-foreground">daniel@example.com</p>
    </div>
    <Badge>Owner</Badge>
  </li>
  <li className="flex items-center gap-3 px-4 py-3">
    <Avatar>
      <Avatar.Image src="…" alt="" />
    </Avatar>
    <div className="min-w-0 flex-1">
      <p className="truncate text-sm font-medium">Priya Nair</p>
      <p className="truncate text-xs text-muted-foreground">priya@example.com</p>
    </div>
    <Badge variant="secondary">Admin</Badge>
  </li>
  <li className="flex items-center gap-3 px-4 py-3">
    <Avatar>
      <Avatar.Fallback>TB</Avatar.Fallback>
    </Avatar>
    <div className="min-w-0 flex-1">
      <p className="truncate text-sm font-medium">Tom Becker</p>
      <p className="truncate text-xs text-muted-foreground">tom@example.com</p>
    </div>
    <Badge variant="secondary">Member</Badge>
  </li>
</ul>`,
        },
      ]}
      props={[
        {
          name: "size",
          type: '"sm" | "default" | "lg" | "xl"',
          default: '"default"',
          description: "Diameter: sm 24 px, default 36 px, lg 48 px, xl 64 px.",
        },
        {
          name: "Avatar.Image src",
          type: "string",
          required: true,
          description: "Image URL.",
        },
        {
          name: "Avatar.Image alt",
          type: "string",
          required: true,
          description: "Alt text for the image.",
        },
        {
          name: "Avatar.Fallback",
          type: "ReactNode",
          description: "Shown when the image is missing or fails to load.",
        },
      ]}
    />
  );
}
