"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectItem, SelectTrigger, SelectValue, SelectContent } from "@/components/ui/select";

export default function TeamForm({ mode, defaultData, onSubmit }) {
  const [name, setName] = useState(defaultData?.name || "");
  const [department, setDepartment] = useState(defaultData?.department || "");
  const [status, setStatus] = useState(defaultData?.status || "Active");

  const submit = () => {
    const data = {
      id: defaultData?.id || Date.now(),
      name,
      department,
      status,
    };
    onSubmit(data);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">
        {mode === "add" ? "Add Member" : "Edit Member"}
      </h2>

      <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />

      <Input value={department} onChange={(e) => setDepartment(e.target.value)} placeholder="Department" />

      <Select value={status} onValueChange={setStatus}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="Active">Active</SelectItem>
          <SelectItem value="Inactive">Inactive</SelectItem>
        </SelectContent>
      </Select>

      <Button onClick={submit} className="w-full">
        {mode === "add" ? "Add" : "Save Changes"}
      </Button>
    </div>
  );
}
