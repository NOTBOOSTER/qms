"use client";

import FiltersSidebar from "@/components/messages/FiltersSidebar";
import MessageList from "@/components/messages/MessageList";
import MessageDetail from "@/components/messages/MessageDetail";
import { useEffect, useState } from "react";
import BarSpinner from "@/components/BarSpinner";

export default function InboxPage() {
  const [data, setData] = useState([]);
  const [opened, setOpened] = useState({});
  const [statusCounts, setStatusCounts] = useState({});
  const [filter, setFilter] = useState({
    status: [],
    priority: [],
    channel: [],
    category: [],
  });
  const fetchData = async () => {
    try {
      const response = await fetch("/api/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(filter),
      });
      const data = await response.json();
      console.log(data);
      setData(data.messages);
      setStatusCounts(data.statusCounts[0]);
    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  };

  useEffect(() => {
    const fetchNow = () => {
      fetchData();
    };
    fetchNow();
  }, [filter]);

  if (data.length === 0) return <BarSpinner />;

  return (
    <div className="flex h-full md:flex-row flex-col">
      <div
        className={`${opened.id ? "block" : "hidden"} lg:hidden md:w-1/3`}
      >
        <MessageDetail opened={opened} close={() => setOpened({})} />
      </div>
      <FiltersSidebar filter={filter} setFilter={setFilter} statusCounts={statusCounts} />
      <MessageList messages={data} setOpened={setOpened} />
      <div
        className={`${opened.id ? "lg:block" : "hidden"} hidden  lg:w-1/3 `}
      >
        <MessageDetail opened={opened} close={() => setOpened({})} />
      </div>
    </div>
  );
}
