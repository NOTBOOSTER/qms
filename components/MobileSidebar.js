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
  X,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: Inbox, label: "Inbox", href: "/messages" },
  { icon: Users, label: "Team", href: "/team" },
  { icon: BarChart2, label: "Analytics", href: "/analytics" }
];


export default function MobileSidebar({ onClose }) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="flex items-center justify-between p-4 border-b">
        <span className="font-bold text-lg">Menu</span>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <Link key={item.href} href={item.href} onClick={onClose}>
            <Button
              variant="ghost"
              className={`w-full justify-start space-x-3 text-left ${
                pathname === item.href
                  ? "bg-blue-100 text-blue-600"
                  : "text-gray-700"
              }`}
            >
              <item.icon
                className={`h-5 w-5 ${
                  pathname === item.href ? "text-blue-600" : "text-gray-600"
                }`}
              />
              <span className="font-medium">{item.label}</span>
            </Button>
          </Link>
        ))}
      </nav>
    </div>
  );
}