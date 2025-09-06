import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function TeamsPage() {
  return (
    <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm">
       <Card className="w-full max-w-2xl text-center">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Teams</CardTitle>
          <CardDescription>This is the teams page. Content coming soon!</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Manage your teams and members here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
