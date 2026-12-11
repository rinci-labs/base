import { Avatar, Badge, Card, Carousel } from "@rinci-labs/ui";
import { cn } from "@rinci-labs/utils";
import { ComponentDoc } from "../../component-doc";

const SLIDES = [
  {
    title: "Mountain Sunrise",
    tag: "Nature",
    color: "from-chart-1 to-chart-2",
  },
  {
    title: "Ocean Depths",
    tag: "Photography",
    color: "from-chart-2 to-chart-3",
  },
  {
    title: "Forest Path",
    tag: "Travel",
    color: "from-chart-3 to-chart-4",
  },
  {
    title: "City Lights",
    tag: "Urban",
    color: "from-chart-4 to-chart-5",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "We moved the whole dashboard over in a week. The form fields saved us the most time.",
    name: "Priya Nair",
    role: "Engineering lead, Northwind",
    initials: "PN",
  },
  {
    quote:
      "Dark mode worked on the first try, and the tokens were easy to match to our brand.",
    name: "Tom Becker",
    role: "Frontend developer, Lumen",
    initials: "TB",
  },
  {
    quote:
      "Keyboard support is consistent across components. Our accessibility audit found nothing to fix.",
    name: "Aiko Tanaka",
    role: "Design systems, Harbor",
    initials: "AT",
  },
];

const RELEASES = [
  {
    version: "v2.4",
    date: "12 Nov",
    title: "Offline mode",
    summary: "Edits sync when the connection returns.",
  },
  {
    version: "v2.3",
    date: "28 Oct",
    title: "Shared views",
    summary: "Save a set of filters and send it to your team.",
  },
  {
    version: "v2.2",
    date: "9 Oct",
    title: "CSV export",
    summary: "Download any table with its current filters.",
  },
  {
    version: "v2.1",
    date: "17 Sep",
    title: "Audit log",
    summary: "See who changed a setting and when.",
  },
];

export function CarouselPage() {
  return (
    <ComponentDoc
      name="Carousel"
      description="Horizontal slide carousel built on CSS scroll-snap, with no dependencies."
      examples={[
        {
          title: "With arrows",
          description:
            "Carousel.Previous and Carousel.Next float over the slides.",
          preview: (
            <Carousel className="w-full max-w-md">
              <Carousel.Content>
                {SLIDES.map((s) => (
                  <Carousel.Item key={s.title}>
                    <div
                      className={cn(
                        "flex h-40 items-end rounded-xl bg-gradient-to-br p-4",
                        s.color,
                      )}
                    >
                      <div>
                        <Badge variant="secondary" className="mb-1 text-[10px]">
                          {s.tag}
                        </Badge>
                        <p className="font-semibold text-white">{s.title}</p>
                      </div>
                    </div>
                  </Carousel.Item>
                ))}
              </Carousel.Content>
              <Carousel.Previous />
              <Carousel.Next />
            </Carousel>
          ),
          code: `<Carousel>
  <Carousel.Content>
    {slides.map((s) => (
      <Carousel.Item key={s.title}>
        <div className="h-40 rounded-xl bg-gradient-to-br ...">
          {s.title}
        </div>
      </Carousel.Item>
    ))}
  </Carousel.Content>
  <Carousel.Previous />
  <Carousel.Next />
</Carousel>`,
        },
        {
          title: "With dots",
          description:
            "Add Carousel.Dots below the content for page indicators.",
          preview: (
            <Carousel className="w-full max-w-md">
              <Carousel.Content>
                {SLIDES.map((s) => (
                  <Carousel.Item key={s.title}>
                    <div
                      className={cn(
                        "flex h-36 items-center justify-center rounded-xl bg-gradient-to-br",
                        s.color,
                      )}
                    >
                      <p className="text-lg font-bold text-white">{s.title}</p>
                    </div>
                  </Carousel.Item>
                ))}
              </Carousel.Content>
              <Carousel.Dots />
            </Carousel>
          ),
          code: `<Carousel>
  <Carousel.Content>
    {slides.map((s) => (
      <Carousel.Item key={s.title}>{s.title}</Carousel.Item>
    ))}
  </Carousel.Content>
  <Carousel.Dots />
</Carousel>`,
        },
        {
          title: "Multiple per view",
          description: "Set basis-1/2 or basis-1/3 on Carousel.Item.",
          preview: (
            <Carousel className="w-full max-w-md">
              <Carousel.Content>
                {SLIDES.map((s) => (
                  <Carousel.Item key={s.title} className="basis-1/2">
                    <div
                      className={cn(
                        "flex h-28 items-center justify-center rounded-xl bg-gradient-to-br text-sm font-semibold text-white",
                        s.color,
                      )}
                    >
                      {s.title}
                    </div>
                  </Carousel.Item>
                ))}
              </Carousel.Content>
              <Carousel.Previous />
              <Carousel.Next />
            </Carousel>
          ),
          code: `<Carousel>
  <Carousel.Content>
    {slides.map((s) => (
      <Carousel.Item key={s.title} className="basis-1/2">
        {/* slide content */}
      </Carousel.Item>
    ))}
  </Carousel.Content>
  <Carousel.Previous />
  <Carousel.Next />
</Carousel>`,
        },
        {
          title: "Card slides",
          description: "A Card inside each Carousel.Item.",
          preview: (
            <Carousel className="w-full max-w-sm">
              <Carousel.Content>
                {[
                  { title: "Analytics", value: "12,430", delta: "+8.2%" },
                  { title: "Revenue", value: "$48,200", delta: "+12.1%" },
                  { title: "Users", value: "3,201", delta: "+4.5%" },
                ].map((stat) => (
                  <Carousel.Item key={stat.title}>
                    <Card>
                      <Card.Content>
                        <p className="text-sm text-muted-foreground">
                          {stat.title}
                        </p>
                        <p className="mt-1 text-2xl font-bold">{stat.value}</p>
                        <Badge variant="success" className="mt-2">
                          {stat.delta}
                        </Badge>
                      </Card.Content>
                    </Card>
                  </Carousel.Item>
                ))}
              </Carousel.Content>
              <Carousel.Dots />
            </Carousel>
          ),
          code: `<Carousel>
  <Carousel.Content>
    {stats.map((s) => (
      <Carousel.Item key={s.title}>
        <Card>
          <Card.Content>
            <p className="text-muted-foreground">{s.title}</p>
            <p className="text-2xl font-bold">{s.value}</p>
          </Card.Content>
        </Card>
      </Carousel.Item>
    ))}
  </Carousel.Content>
  <Carousel.Dots />
</Carousel>`,
        },
        {
          title: "Loop",
          description: "Wraps between the last and first slides.",
          preview: (
            <Carousel loop className="w-full max-w-md">
              <Carousel.Content>
                {SLIDES.map((s) => (
                  <Carousel.Item key={s.title}>
                    <div
                      className={cn(
                        "flex h-32 items-center justify-center rounded-xl bg-gradient-to-br text-white font-bold",
                        s.color,
                      )}
                    >
                      {s.title}
                    </div>
                  </Carousel.Item>
                ))}
              </Carousel.Content>
              <Carousel.Previous />
              <Carousel.Next />
              <Carousel.Dots />
            </Carousel>
          ),
          code: `<Carousel loop>
  <Carousel.Content>...</Carousel.Content>
  <Carousel.Previous />
  <Carousel.Next />
  <Carousel.Dots />
</Carousel>`,
        },
        {
          title: "Testimonials",
          description: "Quote cards with an Avatar, paged by dots.",
          preview: (
            <Carousel className="w-full max-w-md">
              <Carousel.Content>
                {TESTIMONIALS.map((t) => (
                  <Carousel.Item key={t.name}>
                    <Card className="h-full">
                      <Card.Content className="flex flex-col gap-4">
                        <p className="text-sm leading-relaxed">{t.quote}</p>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <Avatar.Fallback>{t.initials}</Avatar.Fallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-medium">{t.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {t.role}
                            </p>
                          </div>
                        </div>
                      </Card.Content>
                    </Card>
                  </Carousel.Item>
                ))}
              </Carousel.Content>
              <Carousel.Dots />
            </Carousel>
          ),
          code: `<Carousel>
  <Carousel.Content>
    {testimonials.map((t) => (
      <Carousel.Item key={t.name}>
        <Card className="h-full">
          <Card.Content className="flex flex-col gap-4">
            <p className="text-sm leading-relaxed">{t.quote}</p>
            <div className="flex items-center gap-3">
              <Avatar>
                <Avatar.Fallback>{t.initials}</Avatar.Fallback>
              </Avatar>
              <div>
                <p className="text-sm font-medium">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </div>
          </Card.Content>
        </Card>
      </Carousel.Item>
    ))}
  </Carousel.Content>
  <Carousel.Dots />
</Carousel>`,
        },
        {
          title: "Partial slides",
          description: "basis-4/5 leaves the next slide showing at the edge.",
          preview: (
            <Carousel className="w-full max-w-md">
              <Carousel.Content>
                {RELEASES.map((r) => (
                  <Carousel.Item key={r.version} className="basis-4/5">
                    <div className="flex h-full flex-col gap-2 rounded-xl border border-border bg-muted/40 p-4">
                      <div className="flex items-center justify-between">
                        <Badge variant="outline">{r.version}</Badge>
                        <span className="text-xs text-muted-foreground">
                          {r.date}
                        </span>
                      </div>
                      <p className="text-sm font-medium">{r.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {r.summary}
                      </p>
                    </div>
                  </Carousel.Item>
                ))}
              </Carousel.Content>
              <Carousel.Dots />
            </Carousel>
          ),
          code: `<Carousel>
  <Carousel.Content>
    {releases.map((r) => (
      <Carousel.Item key={r.version} className="basis-4/5">
        <div className="flex h-full flex-col gap-2 rounded-xl border border-border bg-muted/40 p-4">
          <div className="flex items-center justify-between">
            <Badge variant="outline">{r.version}</Badge>
            <span className="text-xs text-muted-foreground">{r.date}</span>
          </div>
          <p className="text-sm font-medium">{r.title}</p>
          <p className="text-sm text-muted-foreground">{r.summary}</p>
        </div>
      </Carousel.Item>
    ))}
  </Carousel.Content>
  <Carousel.Dots />
</Carousel>`,
        },
      ]}
      props={[
        {
          name: "loop",
          type: "boolean",
          description: "Wrap from last to first slide and vice versa.",
        },
        {
          name: "Carousel.Item › className",
          type: "string",
          description:
            "Slides per view. basis-full shows 1 (default), basis-1/2 shows 2, basis-1/3 shows 3.",
        },
        {
          name: "Carousel.Previous / Next",
          type: "ButtonHTMLAttributes",
          description:
            "Arrow buttons. Disabled at either end unless loop is set.",
        },
        {
          name: "Carousel.Dots",
          type: "{ className?: string }",
          description: "Dot indicators. Click a dot to jump to its slide.",
        },
      ]}
    />
  );
}
