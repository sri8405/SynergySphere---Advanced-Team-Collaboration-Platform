import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function ProjectsPage() {
  return (
    <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm">
      <Card className="w-full max-w-2xl text-center">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Projects</CardTitle>
          <CardDescription>This is the projects page. Content coming soon!</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Stay tuned for project management features.</p>
        </CardContent>
      </Card>
    </div>
  );
}
