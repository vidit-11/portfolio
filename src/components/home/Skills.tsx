import { StackGroup } from "@/lib/schemas";
import { Card } from "./Section";

export default function Skills({ stack }: { stack: StackGroup[] }) {
  return (
    <Card className="p-0">
      <dl className="divide-y">
        {stack.map((group) => (
          <div
            key={group.category}
            className="flex flex-col gap-1 px-6 py-3 sm:flex-row sm:items-baseline sm:gap-6"
          >
            <dt className="w-32 shrink-0 text-sm text-muted-foreground">
              {group.category}
            </dt>
            <dd className="text-sm">{group.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
