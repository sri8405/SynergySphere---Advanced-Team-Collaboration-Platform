import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function TasksPage() {
  return (
    <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm">
       <Card className="w-full max-w-2xl text-center">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Tasks</CardTitle>
          <CardDescription>This is the tasks page. Content coming soon!</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Your task list will appear here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
