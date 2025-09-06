import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm">
       <Card className="w-full max-w-2xl text-center">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Settings</CardTitle>
          <CardDescription>This is the settings page. Content coming soon!</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Customize your application settings here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
