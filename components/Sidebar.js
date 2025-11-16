"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  Inbox,
  Users,
  BarChart2,
  Settings,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: Inbox, label: "Inbox", href: "/messages" },
  { icon: Users, label: "Team", href: "/team" },
  { icon: BarChart2, label: "Analytics", href: "/analytics" }
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-14 bottom-0 w-52 bg-white border-r flex flex-col p-4 space-y-2 overflow-y-auto z-20">
      {menuItems.map((item) => (
        <Link key={item.href} href={item.href}>
          <Button
            variant="ghost"
            className={`w-full justify-start space-x-2 ${
              pathname === item.href ? "bg-blue-100 text-blue-600" : ""
            }`}
          >
            <item.icon
              className={`h-5 w-5 ${
                pathname === item.href ? "text-blue-600" : "text-gray-600"
              }`}
            />
            <span>{item.label}</span>
          </Button>
        </Link>
      ))}
      <Separator className="my-2" />
    </aside>
  );
}
