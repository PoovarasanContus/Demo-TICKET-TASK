import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { ScrollArea } from "./ui/scroll-area";
import {
  Search,
  Filter,
  Send,
  Paperclip,
  MoreVertical,
  Clock,
  User,
  MessageSquare,
} from "lucide-react";

// Mock ticket data
const allTickets = [
  {
    id: "T-1234",
    customer: "Sarah Johnson",
    email: "sarah.j@example.com",
    subject: "Login Issue",
    status: "open",
    priority: "high",
    time: "5 min ago",
    lastMessage: "I can't seem to log into my account...",
  },
  {
    id: "T-1233",
    customer: "Mike Chen",
    email: "mike.c@example.com",
    subject: "Payment Failed",
    status: "open",
    priority: "urgent",
    time: "12 min ago",
    lastMessage: "My payment keeps getting declined",
  },
  {
    id: "T-1232",
    customer: "Emma Wilson",
    email: "emma.w@example.com",
    subject: "Feature Request",
    status: "open",
    priority: "low",
    time: "1 hr ago",
    lastMessage: "Would love to see dark mode support",
  },
  {
    id: "T-1231",
    customer: "David Brown",
    email: "david.b@example.com",
    subject: "Bug Report",
    status: "closed",
    priority: "medium",
    time: "2 hrs ago",
    lastMessage: "Thanks for fixing this!",
  },
  {
    id: "T-1230",
    customer: "Lisa Anderson",
    email: "lisa.a@example.com",
    subject: "Account Question",
    status: "closed",
    priority: "low",
    time: "3 hrs ago",
    lastMessage: "Perfect, that answered my question",
  },
];

const mockMessages: Record<string, Array<{ id: string; sender: string; message: string; time: string; isAgent: boolean }>> = {
  "T-1234": [
    {
      id: "1",
      sender: "Sarah Johnson",
      message: "Hi, I can't seem to log into my account. I keep getting an error message.",
      time: "10:45 AM",
      isAgent: false,
    },
    {
      id: "2",
      sender: "Support Agent",
      message: "Hello Sarah! I'm sorry to hear you're having trouble. Can you tell me what error message you're seeing?",
      time: "10:47 AM",
      isAgent: true,
    },
    {
      id: "3",
      sender: "Sarah Johnson",
      message: "It says 'Invalid credentials' but I'm sure I'm using the right password.",
      time: "10:48 AM",
      isAgent: false,
    },
    {
      id: "4",
      sender: "Support Agent",
      message: "Let me check your account. Have you tried resetting your password recently?",
      time: "10:50 AM",
      isAgent: true,
    },
  ],
  "T-1233": [
    {
      id: "1",
      sender: "Mike Chen",
      message: "My payment keeps getting declined even though my card has funds.",
      time: "9:30 AM",
      isAgent: false,
    },
    {
      id: "2",
      sender: "Support Agent",
      message: "Hi Mike, I can help you with that. Can you please verify the card number ends in?",
      time: "9:32 AM",
      isAgent: true,
    },
  ],
  "T-1232": [
    {
      id: "1",
      sender: "Emma Wilson",
      message: "Would love to see dark mode support in the app!",
      time: "8:15 AM",
      isAgent: false,
    },
  ],
};

export function Tickets() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [newMessage, setNewMessage] = useState("");

  const selectedTicket = id ? allTickets.find((t) => t.id === id) : null;
  const messages = id ? mockMessages[id] || [] : [];

  const filteredTickets = allTickets.filter(
    (ticket) =>
      ticket.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // In a real app, this would send the message to the server
      console.log("Sending message:", newMessage);
      setNewMessage("");
    }
  };

  return (
    <div className="flex h-screen">
      {/* Tickets List */}
      <div className="w-96 border-r border-gray-200 bg-white flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Tickets</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search tickets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2 mt-3">
            <Button variant="outline" size="sm" className="flex-1">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-2 space-y-1">
            {filteredTickets.map((ticket) => (
              <div
                key={ticket.id}
                onClick={() => navigate(`/tickets/${ticket.id}`)}
                className={`p-4 rounded-lg cursor-pointer transition-colors ${
                  id === ticket.id
                    ? "bg-blue-50 border border-blue-200"
                    : "hover:bg-gray-50 border border-transparent"
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-gray-900">{ticket.id}</span>
                    <Badge
                      variant={
                        ticket.priority === "urgent"
                          ? "destructive"
                          : ticket.priority === "high"
                          ? "default"
                          : "secondary"
                      }
                      className="text-xs"
                    >
                      {ticket.priority}
                    </Badge>
                  </div>
                  <Badge variant={ticket.status === "open" ? "outline" : "secondary"} className="text-xs">
                    {ticket.status}
                  </Badge>
                </div>
                <div className="text-sm font-medium text-gray-900 mb-1">{ticket.subject}</div>
                <div className="text-sm text-gray-600 mb-1">{ticket.customer}</div>
                <div className="text-xs text-gray-500 truncate">{ticket.lastMessage}</div>
                <div className="text-xs text-gray-400 mt-2">{ticket.time}</div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Chat Window */}
      <div className="flex-1 flex flex-col bg-gray-50">
        {selectedTicket ? (
          <>
            {/* Chat Header */}
            <div className="bg-white border-b border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-lg font-semibold text-gray-900">{selectedTicket.subject}</h3>
                    <Badge
                      variant={
                        selectedTicket.priority === "urgent"
                          ? "destructive"
                          : selectedTicket.priority === "high"
                          ? "default"
                          : "secondary"
                      }
                    >
                      {selectedTicket.priority}
                    </Badge>
                    <Badge variant={selectedTicket.status === "open" ? "outline" : "secondary"}>
                      {selectedTicket.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {selectedTicket.customer}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {selectedTicket.time}
                    </div>
                    <span>{selectedTicket.id}</span>
                  </div>
                </div>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-6">
              <div className="space-y-4 max-w-4xl mx-auto">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.isAgent ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-lg ${
                        msg.isAgent
                          ? "bg-blue-600 text-white"
                          : "bg-white text-gray-900 border border-gray-200"
                      } rounded-lg p-4 shadow-sm`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium">{msg.sender}</span>
                        <span
                          className={`text-xs ${
                            msg.isAgent ? "text-blue-100" : "text-gray-500"
                          }`}
                        >
                          {msg.time}
                        </span>
                      </div>
                      <p className="text-sm">{msg.message}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="bg-white border-t border-gray-200 p-4">
              <div className="max-w-4xl mx-auto">
                <div className="flex gap-2">
                  <Button variant="outline" size="icon">
                    <Paperclip className="w-5 h-5" />
                  </Button>
                  <Textarea
                    placeholder="Type your message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    className="resize-none"
                    rows={3}
                  />
                  <Button onClick={handleSendMessage} size="icon" className="self-end">
                    <Send className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Select a ticket</h3>
              <p className="text-gray-500">Choose a ticket from the list to view the conversation</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}