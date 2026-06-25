import { CalendarDays, Home, Users } from "lucide-react";
import Link from "next/link";

const items = [
  { href: "/", icon: Home, label: "Home" },
  { href: "/join", icon: Users, label: "Join" },
  { href: "/schedule", icon: CalendarDays, label: "Schedule" }
];

export function Sidebar() {
  return (
    <aside className="hidden w-20 border-r border-gray-200 bg-white lg:block">
      <nav className="sticky top-16 grid gap-2 p-3">
        {items.map((item) => (
          <Link key={item.label} href={item.href} className="grid place-items-center gap-1 rounded-md px-2 py-3 text-xs font-medium text-gray-600 hover:bg-blue-50 hover:text-zoom-blue">
            <item.icon className="h-5 w-5" />
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
