"use client";

import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import TeamForm from "@/components/team/TeamForm";
import TeamTable from "@/components/team/TeamTable";

export default function TeamPage() {
  const [teamMembers, setTeamMembers] = useState([]);
  const [openAdd, setOpenAdd] = useState(false);

  useEffect(() => {
    const load = async () => {
      const r = await fetch("/api/team");
      const d = await r.json();
      setTeamMembers(d.teams);
    };
    load();
  }, []);

  const addMember = (m) => setTeamMembers((p) => [...p, m]);
  const updateMember = (m) =>
    setTeamMembers((p) => p.map((x) => (x.id === m.id ? m : x)));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Team Members</h1>

        <Dialog open={openAdd} onOpenChange={setOpenAdd}>
          <DialogTrigger asChild>
            <Button>+ Add Member</Button>
          </DialogTrigger>
          <DialogContent>
            <TeamForm
              mode="add"
              onSubmit={(data) => {
                addMember(data);
                setOpenAdd(false);
              }}
            />
          </DialogContent>
        </Dialog>
      </div>

      <TeamTable teamMembers={teamMembers} updateMember={updateMember} />
    </div>
  );
}
