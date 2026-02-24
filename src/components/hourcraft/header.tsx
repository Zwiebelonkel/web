import { HourCraftLogo } from "@/components/icons";

export default function Header() {
  return (
    <header className="flex h-16 items-center border-b bg-card/50 px-4 md:px-8">
      <div className="flex items-center gap-3">
        <HourCraftLogo className="h-8 w-8 text-accent" />
        <h1 className="text-xl font-bold tracking-tight text-foreground">
          HourCraft
        </h1>
      </div>
    </header>
  );
}
