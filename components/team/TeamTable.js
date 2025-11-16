"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import TeamForm from "./TeamForm";

export default function TeamTable({ teamMembers, updateMember }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Department</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {teamMembers.map((m) => (
          <TableRow key={m.id}>
            <TableCell className="flex items-center space-x-2">
              <Avatar>
                <AvatarFallback>{m.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <span>{m.name}</span>
            </TableCell>

            <TableCell>{m.department}</TableCell>

            <TableCell>
              <Badge variant={m.status === "Active" ? "success" : "destructive"}>
                {m.status}
              </Badge>
            </TableCell>

            <TableCell className="text-right">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="ghost">Edit</Button>
                </DialogTrigger>
                <DialogContent>
                  <TeamForm
                    mode="edit"
                    defaultData={m}
                    onSubmit={(data) => updateMember(data)}
                  />
                </DialogContent>
              </Dialog>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
