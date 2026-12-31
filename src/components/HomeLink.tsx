"use client";

import { cn } from "@/lib/utils";
import { House } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function HomeLink() {
  const active = usePathname() === "/";

  return (
    <Link
      href="/"
      title="Home"
      aria-label="Home"
      aria-current={active ? "page" : undefined}
      className={cn(
        "-ml-2 flex size-9 shrink-0 items-center justify-center rounded-md transition-colors hover:bg-accent hover:text-foreground",
        active ? "text-foreground" : "text-muted-foreground",
      )}
    >
      <House className="size-[18px]" aria-hidden="true" />
    </Link>
  );
}
