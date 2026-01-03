import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  UserPlus,
  IndianRupee,
  TrendingUp,
  AlertCircle,
  Settings,
  Menu,
  FileText
} from "lucide-react";
import logo from "@assets/generated_images/official_municipal_corporation_of_delhi_emblem_logo_minimalist.png";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Employees", href: "/employees", icon: Users },
  { name: "Attendance", href: "/attendance", icon: CalendarCheck },
  { name: "Recruitment", href: "/recruitment", icon: UserPlus },
  { name: "Payroll", href: "/payroll", icon: IndianRupee },
  { name: "Performance", href: "/performance", icon: TrendingUp },
  { name: "Grievances", href: "/grievances", icon: AlertCircle },
  { name: "Reports", href: "/reports", icon: FileText },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <div className="hidden border-r bg-sidebar md:block w-64 flex-shrink-0 min-h-screen">
      <div className="flex h-16 items-center px-6 border-b border-sidebar-border">
        <img src={logo} alt="MCD Logo" className="h-8 w-8 mr-3 rounded-full bg-white p-0.5" />
        <span className="font-heading font-bold text-lg text-sidebar-foreground tracking-tight">
          MCD HRMS
        </span>
      </div>
      <div className="flex flex-col gap-y-1 py-4 px-3">
        {navigation.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.name} href={item.href}>
              <div
                className={cn(
                  "group flex items-center gap-x-3 rounded-md px-3 py-2 text-sm font-medium transition-colors cursor-pointer",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                {item.name}
              </div>
            </Link>
          );
        })}
      </div>
      <div className="mt-auto px-6 py-6 border-t border-sidebar-border">
        <div className="flex items-center gap-x-3">
          <div className="h-9 w-9 rounded-full bg-sidebar-accent flex items-center justify-center text-sidebar-foreground font-bold">
            AD
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-sidebar-foreground">Admin User</span>
            <span className="text-xs text-sidebar-foreground/60">System Admin</span>
          </div>
        </div>
      </div>
    </div>
  );
}
