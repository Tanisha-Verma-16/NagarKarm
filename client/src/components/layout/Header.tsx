import { Bell, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Header() {
  return (
    <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b bg-background px-6 shadow-sm">
      <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
        <form className="relative flex flex-1" action="#" method="GET">
          <label htmlFor="search-field" className="sr-only">
            Search employees, files, or records
          </label>
          <div className="relative w-full max-w-md my-auto">
            <Search
              className="pointer-events-none absolute inset-y-0 left-2 h-full w-4 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              id="search-field"
              className="pl-8 h-9 bg-secondary/50 border-transparent focus:bg-background focus:border-input transition-all"
              placeholder="Search employees, IDs, or departments..."
              type="search"
              name="search"
            />
          </div>
        </form>
        <div className="flex items-center gap-x-4 lg:gap-x-6">
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5 text-muted-foreground" />
            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-destructive ring-2 ring-background" />
            <span className="sr-only">View notifications</span>
          </Button>
          <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-border" aria-hidden="true" />
          
          <div className="text-sm text-right hidden md:block">
            <p className="text-foreground font-medium">Municipal Corporation of Delhi</p>
            <p className="text-muted-foreground text-xs">Central Zone</p>
          </div>
        </div>
      </div>
    </header>
  );
}
