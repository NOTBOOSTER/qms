import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function FiltersSidebar({ filter, setFilter, statusCounts }) {
  const toggle = (group, value) => {
    setFilter((prev) => {
      const exists = prev[group].includes(value);
      return {
        ...prev,
        [group]: exists
          ? prev[group].filter((v) => v !== value)
          : [...prev[group], value],
      };
    });
  };

  const clear = () =>
    setFilter({
      status: [],
      priority: [],
      channel: [],
      category: [],
    });

  return (
    <aside className="min-w-64 border-r p-4 w-full md:w-64 lg:w-72 flex flex-col">
      <h2 className="font-semibold mb-4">Filters</h2>
      <Separator />

      <div className="space-y-6 mt-4 text-sm">
        <div>
          <h3 className="font-medium mb-2">Status</h3>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Checkbox
                checked={filter.status.includes("new")}
                onCheckedChange={() => toggle("status", "new")}
              />
              <label>New ({statusCounts.new})</label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                checked={filter.status.includes("in_progress")}
                onCheckedChange={() => toggle("status", "in_progress")}
              />
              <label>In Progress ({statusCounts.in_progress})</label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                checked={filter.status.includes("resolved")}
                onCheckedChange={() => toggle("status", "resolved")}
              />
              <label>Resolved ({statusCounts.resolved})</label>
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-medium mb-2">Priority</h3>
          <div className="space-y-2">
            {["urgent", "high", "medium", "low"].map((p) => (
              <div key={p} className="flex items-center space-x-2">
                <Checkbox
                  checked={filter.priority.includes(p)}
                  onCheckedChange={() => toggle("priority", p)}
                />
                <label className="capitalize">{p}</label>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-medium mb-2">Channel</h3>
          <div className="space-y-2">
            {["email", "twitter", "instagram", "chat", "whatsapp", "facebook"].map(
              (c) => (
                <div key={c} className="flex items-center space-x-2">
                  <Checkbox
                    checked={filter.channel.includes(c)}
                    onCheckedChange={() => toggle("channel", c)}
                  />
                  <label className="capitalize">{c}</label>
                </div>
              )
            )}
          </div>
        </div>

        <div>
          <h3 className="font-medium mb-2">Category</h3>
          <div className="space-y-2">
            {["bug", "question", "complaint", "billing", "technical", "request", "praise"].map(
              (cat) => (
                <div key={cat} className="flex items-center space-x-2">
                  <Checkbox
                    checked={filter.category.includes(cat)}
                    onCheckedChange={() => toggle("category", cat)}
                  />
                  <label className="capitalize">{cat}</label>
                </div>
              )
            )}
          </div>
        </div>

        <Button variant="outline" className="w-full" onClick={clear}>
          Clear Filters
        </Button>
      </div>
    </aside>
  );
}
