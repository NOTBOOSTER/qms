import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, MoreVertical, Mail, Instagram, Twitter, MessageSquare } from "lucide-react";

export default function MessageDetail({ opened, close }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 10);
    return () => clearTimeout(t);
  }, []);

  if (!opened) return null;

  const formatDate = (d) =>
    new Date(d).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  const getChannelIcon = () => {
    switch (opened.channel) {
      case "email":
        return <Mail className="inline w-4 h-4 mr-1" />;
      case "instagram":
        return <Instagram className="inline w-4 h-4 mr-1" />;
      case "twitter":
        return <Twitter className="inline w-4 h-4 mr-1" />;
      default:
        return <MessageSquare className="inline w-4 h-4 mr-1" />;
    }
  };

  return (
    <div
      className={`flex-1 p-6 flex flex-col transition-all duration-300 ${
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
      }`}
    >
      <div className="flex justify-between items-center mb-4">
        <Button variant="ghost" onClick={close}>
          <ArrowLeft className="mr-2" /> Back to list
        </Button>
        <Button variant="ghost" size="icon">
          <MoreVertical />
        </Button>
      </div>

      <div className="space-y-6">
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold mb-3">Customer Information</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Name:</span>
                <span className="font-medium">{opened.customer_name || "Unknown"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Email:</span>
                <span className="font-medium">{opened.customer_email || "N/A"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Channel:</span>
                <span className="font-medium">{getChannelIcon()}{opened.channel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Created:</span>
                <span className="font-medium">{formatDate(opened.created_at)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold mb-3">Ticket Details</h3>
            <div className="space-y-3">
              <div className="flex flex-col gap-2">
                <span className="text-sm text-gray-600">Status</span>
                <Select defaultValue={opened.status}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">New</SelectItem>
                    <SelectItem value="in_progress">In Progress</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Priority:</span>
                <Badge>{opened.priority}</Badge>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Category:</span>
                <Badge variant="outline">{opened.category}</Badge>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Assigned To:</span>
                <span className="font-medium">{opened.assigned_to || "Unassigned"}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold mb-2">Subject</h3>
            <p className="text-sm">{opened.subject}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold mb-2">Message</h3>
            <p className="text-sm whitespace-pre-wrap">{opened.message}</p>
          </CardContent>
        </Card>

        {opened.ai_suggested_response && (
          <Card className="border-blue-200 bg-blue-50">
            <CardContent className="p-4">
              <h3 className="font-semibold mb-2 text-blue-900">AI Suggested Response</h3>
              <p className="text-sm mb-3 whitespace-pre-wrap">{opened.ai_suggested_response}</p>
              <div className="flex space-x-2">
                <Button size="sm">Use This</Button>
                <Button size="sm" variant="outline">Regenerate</Button>
              </div>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold mb-2">Your Response</h3>
            <Textarea placeholder="Type your response here..." className="min-h-[120px] mb-3" />
            <div className="flex space-x-2">
              <Button>Send Reply</Button>
              <Button variant="outline">Add Internal Note</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}