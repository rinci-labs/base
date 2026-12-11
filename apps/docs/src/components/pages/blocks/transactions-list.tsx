import { Avatar, Badge, Button, Card, Input } from "@rinci-labs/ui";
import { Download, Search } from "lucide-react";

type Status = "paid" | "pending" | "refunded";

const transactions: {
  id: string;
  name: string;
  email: string;
  amount: string;
  status: Status;
}[] = [
  {
    id: "1",
    name: "Acme Corp",
    email: "billing@acme.co",
    amount: "$4,200.00",
    status: "paid",
  },
  {
    id: "2",
    name: "Globex Inc",
    email: "ap@globex.com",
    amount: "$1,800.00",
    status: "paid",
  },
  {
    id: "3",
    name: "Initech",
    email: "finance@initech.io",
    amount: "$350.00",
    status: "refunded",
  },
  {
    id: "4",
    name: "Umbrella Ltd",
    email: "accounts@umbrella.co",
    amount: "$9,100.00",
    status: "pending",
  },
  {
    id: "5",
    name: "Soylent Corp",
    email: "pay@soylent.com",
    amount: "$670.00",
    status: "paid",
  },
];

const statusVariant = {
  paid: "success",
  pending: "warning",
  refunded: "ghost",
} as const;

export function TransactionsList() {
  return (
    <Card>
      <Card.Header
        action={
          <Button variant="outline" size="sm" leftIcon={<Download />}>
            Export
          </Button>
        }
      >
        <Card.Title className="text-sm">Transactions</Card.Title>
        <Card.Description className="text-xs">
          Payments received in the last 24 hours
        </Card.Description>
      </Card.Header>
      <Card.Content className="space-y-3">
        <Input
          size="sm"
          aria-label="Search transactions"
          placeholder="Search by customer"
          leftElement={<Search className="size-3.5" />}
        />
        <ul className="divide-y divide-border">
          {transactions.map((tx) => (
            <li key={tx.id} className="flex items-center gap-3 py-2.5">
              <Avatar size="sm">
                <Avatar.Fallback>
                  {tx.name.slice(0, 2).toUpperCase()}
                </Avatar.Fallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{tx.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {tx.email}
                </p>
              </div>
              <Badge size="sm" variant={statusVariant[tx.status]}>
                {tx.status}
              </Badge>
              <p className="w-24 text-right text-sm font-medium tabular-nums">
                {tx.amount}
              </p>
            </li>
          ))}
        </ul>
      </Card.Content>
    </Card>
  );
}
