import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { NagarSahayakChat } from "../chat/NagarSahayakChat";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="flex min-h-screen bg-muted/20">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          {children}
        </main>
      </div>
      <NagarSahayakChat />
    </div>
  );
}

