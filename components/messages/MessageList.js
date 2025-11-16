"use client";

import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useMemo } from "react";

export default function MessageList({ messages, setOpened }) {
  const formatTimeAgo = useMemo(() => {
    return (date) => {
      const diff = Date.now() - new Date(date).getTime();
      const mins = Math.floor(diff / 60000);
      if (mins < 1) return "just now";
      if (mins < 60) return `${mins} min ago`;
      const hours = Math.floor(mins / 60);
      if (hours < 24) return `${hours} hr ago`;
      const days = Math.floor(hours / 24);
      return `${days}d ago`;
    };
  }, []);

  const channelLabels = {
    email: "Email",
    twitter: "Twitter",
    instagram: "Instagram",
    chat: "Chat",
    whatsapp: "WhatsApp",
    facebook: "Facebook",
  };

  const priorityColors = {
    urgent: "border-red-500",
    high: "border-orange-500",
    medium: "border-yellow-500",
    low: "border-blue-500",
  };

  const priorityBadges = {
    urgent: "destructive",
    high: "default",
    medium: "outline",
    low: "secondary",
  };

  return (
    <div className="min-w-0 flex-1 w-full border-r flex flex-col md:w-80 lg:w-96">
      <div className="p-4 flex space-x-2">
        <Input placeholder="Search messages..." />
        <Select>
          <SelectTrigger className="w-[100px]">
            <SelectValue placeholder="Sort" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest</SelectItem>
            <SelectItem value="oldest">Oldest</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <ScrollArea className="flex-1">
        <div className="space-y-4 p-4">
          {messages.map((t) => (
            <Card
              onClick={() => setOpened(t)}
              key={t.id}
              className={`border-l-4 ${
                priorityColors[t.priority] || "border-blue-500"
              }`}
            >
              <CardContent className="p-4 space-y-1">
                <Badge variant={priorityBadges[t.priority] || "default"}>
                  {t.priority?.toUpperCase() || "NORMAL"}
                </Badge>

                <div className="font-medium">
                  {t.customer_name} • {channelLabels[t.channel]} •{" "}
                  {formatTimeAgo(t.created_at)}
                </div>

                <div>{t.subject}</div>

                <div className="text-sm text-gray-500 line-clamp-2">
                  {t.message}
                </div>

                <div className="flex items-center space-x-2 mt-2">
                  {t.category && <Badge>{t.category}</Badge>}
                  <Avatar>
                    <AvatarFallback>
                      {t.assigned_to
                        ? t.assigned_to
                            .split(" ")
                            .map((x) => x[0])
                            .join("")
                        : "NA"}
                    </AvatarFallback>
                  </Avatar>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
