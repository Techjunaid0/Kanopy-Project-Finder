import Logo from "@/components/brand/logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-dvh flex-col bg-sidebar px-4 py-10">
      <main className="m-auto w-full max-w-sm">
        <Logo className="mb-8 justify-center text-white" />
        <div className="rounded-lg bg-card p-6 shadow-lg sm:p-8">{children}</div>
      </main>
    </div>
  );
}
