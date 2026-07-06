import { LogoutButton } from "@/components/dashboard/LogoutButton";

type DashboardHeaderProps = {
  user: {
    name: string;
    email: string;
  };
};

export function DashboardHeader({ user }: DashboardHeaderProps) {
  return (
    <header className="border-b border-border bg-white px-4 py-4 sm:px-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-muted">Sesion activa</p>
          <h1 className="text-xl font-semibold text-foreground">{user.name}</h1>
          <p className="text-sm text-muted">{user.email}</p>
        </div>
        <LogoutButton />
      </div>
    </header>
  );
}
