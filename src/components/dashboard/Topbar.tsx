import LogoutButton from "@/components/dashboard/logout-button";
import MobileNav from "@/components/dashboard/mobile-nav";
import type { SessionUser } from "@/lib/session";

export default function Topbar({ user }: { user: SessionUser }) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b bg-card px-4 sm:px-6 lg:px-8">
      <MobileNav />
      <span className="font-semibold tracking-tight lg:hidden">Kanopy</span>
      <div className="ml-auto flex min-w-0 items-center gap-4">
        <div className="hidden min-w-0 text-right text-sm leading-tight sm:block">
          <p className="truncate font-medium">{user.name}</p>
          <p className="truncate text-muted-foreground">{user.email}</p>
        </div>
        <LogoutButton />
      </div>
    </header>
  );
}
