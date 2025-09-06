import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Paperclip, Search, Send, Smile } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const contacts = [
  { name: "Alex Ray", avatar: "https://picsum.photos/id/21/100", status: "online", lastMessage: "Sounds good!", unread: 2 },
  { name: "Jordan Lee", avatar: "https://picsum.photos/id/22/100", status: "offline", lastMessage: "See you tomorrow.", unread: 0 },
  { name: "Casey Smith", avatar: "https://picsum.photos/id/23/100", status: "online", lastMessage: "Can you review this?", unread: 0 },
  { name: "Taylor Green", avatar: "https://picsum.photos/id/24/100", status: "away", lastMessage: "I'll be back in 15.", unread: 5 },
  { name: "Morgan Brown", avatar: "https://picsum.photos/id/25/100", status: "offline", lastMessage: "Project update is live.", unread: 0 },
  { name: "Jamie Johnson", avatar: "https://picsum.photos/id/26/100", status: "online", lastMessage: "Let's sync up.", unread: 1 },
];

const messages = [
  { from: "me", text: "Hey Alex! Do you have a moment to review the latest designs for the QuantumLeap project?", time: "3:30 PM" },
  { from: "them", text: "Hey! Yeah, absolutely. Send them over.", time: "3:31 PM" },
  { from: "me", text: "Great, here's the Figma link: [link]", time: "3:31 PM" },
  { from: "me", text: "Let me know your thoughts on the new dashboard layout.", time: "3:32 PM" },
  { from: "them", text: "Just opened it. Wow, this looks fantastic! The new data visualization components are a huge improvement.", time: "3:35 PM" },
  { from: "them", text: "I have a few minor suggestions for the color palette, but overall, it's a huge step forward.", time: "3:36 PM" },
  { from: "me", text: "Awesome, glad you like it! Happy to hear your feedback on the colors.", time: "3:37 PM" },
];

export default function ChatPage() {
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
            {contacts.map((contact) => (
              <div key={contact.name} className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer ${contact.unread > 0 ? 'bg-accent' : 'hover:bg-accent'}`}>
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
            ))}
          </div>
        </ScrollArea>
      </div>

      <div className="md:col-span-2 lg:col-span-3 flex flex-col h-full">
        <div className="flex items-center gap-4 p-4 border-b">
          <Avatar>
            <AvatarImage src="https://picsum.photos/id/21/100" alt="Alex Ray" />
            <AvatarFallback>AR</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-xl font-semibold">Alex Ray</h2>
            <p className="text-sm text-muted-foreground flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              Online
            </p>
          </div>
        </div>

        <ScrollArea className="flex-1 p-4">
          <div className="space-y-6">
            {messages.map((message, index) => (
              <div key={index} className={`flex items-end gap-3 ${message.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                {message.from === 'them' && <Avatar className="h-8 w-8"><AvatarImage src="https://picsum.photos/id/21/100" /><AvatarFallback>AR</AvatarFallback></Avatar>}
                <div className={`max-w-xs lg:max-w-md p-3 rounded-xl ${message.from === 'me' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                  <p>{message.text}</p>
                  <p className={`text-xs mt-1 ${message.from === 'me' ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>{message.time}</p>
                </div>
                 {message.from === 'me' && <Avatar className="h-8 w-8"><AvatarImage src="https://picsum.photos/100" /><AvatarFallback>JD</AvatarFallback></Avatar>}
              </div>
            ))}
          </div>
        </ScrollArea>

        <div className="p-4 border-t">
          <div className="relative">
            <Input placeholder="Type your message..." className="pr-28" />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center">
              <Button variant="ghost" size="icon"><Smile className="h-5 w-5" /></Button>
              <Button variant="ghost" size="icon"><Paperclip className="h-5 w-5" /></Button>
              <Button size="icon"><Send className="h-5 w-5" /></Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
