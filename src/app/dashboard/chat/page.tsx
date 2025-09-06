import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function ChatPage() {
  return (
    <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm">
       <Card className="w-full max-w-2xl text-center">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Chat</CardTitle>
          <CardDescription>This is the chat page. Content coming soon!</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Real-time messaging is on its way.</p>
        </CardContent>
      </Card>
    </div>
  );
}
