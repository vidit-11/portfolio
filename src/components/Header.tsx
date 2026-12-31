import Link from "next/link";
import { ChaosButton } from "./chaos/Chaos";
import NavLinks from "./NavLinks";
import ThemeToggle from "./ThemeToggle";
import { YamlToggle } from "./yaml/ViewMode";

import routesData from "@/data/routes.json";

const navLinks = routesData.routes
  .filter((route) => route.showInNav && route.path !== "/")
  .map((route) => ({
    name: route.name,
    href: route.path,
    title: route.description,
  }));

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-2 px-3 min-[360px]:px-4 sm:gap-4 sm:px-6">
        <Link
          href="/"
          className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-foreground text-background transition-opacity hover:opacity-80"
          title="Home"
          aria-label="Home"
        >
          {/* Same >_ mark as the favicon */}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-[18px]"
            aria-hidden="true"
          >
            <path d="m4 6 6 6-6 6" />
            <path d="M13 18h7" className="stroke-brand" />
          </svg>
        </Link>
        <div className="flex items-center min-[360px]:gap-1">
          <NavLinks links={navLinks} />
          <ChaosButton />
          <YamlToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
