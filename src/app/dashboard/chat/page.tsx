
"use client";

import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessagesSquare, Paperclip, Search, Send, Smile } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

type Contact = {
  name: string;
  avatar: string;
  status: "online" | "offline" | "away";
  lastMessage: string;
  unread: number;
};

const initialMessages = [
  { from: "me", text: "Hey Alex! Do you have a moment to review the latest designs for the QuantumLeap project?", time: "3:30 PM" },
  { from: "them", text: "Hey! Yeah, absolutely. Send them over.", time: "3:31 PM" },
  { from: "me", text: "Great, here's the Figma link: [link]", time: "3:31 PM" },
  { from: "me", text: "Let me know your thoughts on the new dashboard layout.", time: "3:32 PM" },
  { from: "them", text: "Just opened it. Wow, this looks fantastic! The new data visualization components are a huge improvement.", time: "3:35 PM" },
  { from: "them", text: "I have a few minor suggestions for the color palette, but overall, it's a huge step forward.", time: "3:36 PM" },
  { from: "me", text: "Awesome, glad you like it! Happy to hear your feedback on the colors.", time: "3:37 PM" },
];

const emptyContact: Contact = { name: "No Contacts", avatar: "", status: "offline", lastMessage: "Invite team members to start chatting.", unread: 0 };


export default function ChatPage() {
  const { toast } = useToast();
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [messages, setMessages] = useState(initialMessages);
  const [newMessage, setNewMessage] = useState("");
  const [activeContact, setActiveContact] = useState<Contact>(contacts[0] || emptyContact);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() === "" || contacts.length === 0) return;

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages([...messages, { from: "me", text: newMessage, time }]);
    setNewMessage("");

    // Simulate a reply
    setTimeout(() => {
        const replyTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setMessages(prev => [...prev, { from: "them", text: "Got it, thanks!", time: replyTime }]);
    }, 1500);
  };
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 h-[calc(100vh-8rem)] gap-4">
      <div className="md:col-span-1 lg:col-span-1 flex flex-col border-r">
        <div className="p-4 border-b">
          <h1 className="text-2xl font-bold font-headline">Conversations</h1>
          <div className="relative mt-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search contacts..." className="pl-10" />
          </div>
        </div>
        <ScrollArea className="flex-1">
          <div className="space-y-2 p-4">
            {contacts.length > 0 ? contacts.map((contact) => (
              <div 
                key={contact.name} 
                className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer ${activeContact.name === contact.name ? 'bg-accent' : 'hover:bg-accent'}`}
                onClick={() => {
                  setActiveContact(contact);
                  toast({ title: `Switched to chat with ${contact.name}` });
                }}
              >
                <Avatar className="relative h-10 w-10">
                  <AvatarImage src={contact.avatar} alt={contact.name} />
                  <AvatarFallback>{contact.name.substring(0, 2)}</AvatarFallback>
                  <span className={`absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full ${contact.status === 'online' ? 'bg-green-500' : 'bg-gray-400'} ring-2 ring-background`} />
                </Avatar>
                <div className="flex-1">
                  <p className="font-semibold">{contact.name}</p>
                  <p className="text-sm text-muted-foreground truncate">{contact.lastMessage}</p>
                </div>
                {contact.unread > 0 && <Badge>{contact.unread}</Badge>}
              </div>
            )) : (
              <div className="text-center text-muted-foreground p-8">
                <p>No contacts yet.</p>
                <p className="text-sm">Invite members from the 'Teams' page.</p>
              </div>
            )}
          </div>
        </ScrollArea>
      </div>

      <div className="md:col-span-2 lg:col-span-3 flex flex-col h-full">
        <div className="flex items-center gap-4 p-4 border-b">
          <Avatar>
            <AvatarImage src={activeContact.avatar} alt={activeContact.name} />
            <AvatarFallback>{activeContact.name.substring(0,2)}</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-xl font-semibold">{activeContact.name}</h2>
            <p className="text-sm text-muted-foreground flex items-center gap-2">
               {contacts.length > 0 && <>
                <span className={`h-2 w-2 rounded-full ${activeContact.status === 'online' ? 'bg-green-500' : 'bg-gray-400'}`} />
                {activeContact.status.charAt(0).toUpperCase() + activeContact.status.slice(1)}
              </>}
            </p>
          </div>
        </div>

        <ScrollArea className="flex-1 p-4">
          {contacts.length > 0 ? (
            <div className="space-y-6">
              {messages.map((message, index) => (
                <div key={index} className={`flex items-end gap-3 ${message.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                  {message.from === 'them' && <Avatar className="h-8 w-8"><AvatarImage src={activeContact.avatar} /><AvatarFallback>{activeContact.name.substring(0,2)}</AvatarFallback></Avatar>}
                  <div className={`max-w-xs lg:max-w-md p-3 rounded-xl ${message.from === 'me' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                    <p>{message.text}</p>
                    <p className={`text-xs mt-1 ${message.from === 'me' ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>{message.time}</p>
                  </div>
                  {message.from === 'me' && <Avatar className="h-8 w-8"><AvatarImage src="https://picsum.photos/100" /><AvatarFallback>JD</AvatarFallback></Avatar>}
                </div>
              ))}
            </div>
          ) : (
             <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                <MessagesSquare className="h-16 w-16 mb-4" />
                <h3 className="text-xl font-semibold">No messages yet</h3>
                <p>Select a contact to start a conversation.</p>
            </div>
          )}
        </ScrollArea>

        <form onSubmit={handleSendMessage} className="p-4 border-t">
          <div className="relative">
            <Input 
              placeholder="Type your message..." 
              className="pr-28" 
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              disabled={contacts.length === 0}
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center">
              <Button type="button" variant="ghost" size="icon" onClick={() => toast({title: "Emoji picker placeholder"})} disabled={contacts.length === 0}><Smile className="h-5 w-5" /></Button>
              <Button type="button" variant="ghost" size="icon" onClick={() => toast({title: "File attachment placeholder"})} disabled={contacts.length === 0}><Paperclip className="h-5 w-5" /></Button>
              <Button type="submit" size="icon" disabled={contacts.length === 0}><Send className="h-5 w-5" /></Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
