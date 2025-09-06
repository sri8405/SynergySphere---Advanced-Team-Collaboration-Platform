
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Github, Mail, Lock, User } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SynergySphereLogo } from "@/components/icons";
import { useToast } from "@/hooks/use-toast";

export default function AuthenticationPage() {
  const { toast } = useToast();
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState(0);

  const getStrength = (password: string) => {
    let score = 0;
    if (!password) return 0;
    if (password.length > 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
    setStrength(getStrength(newPassword));
  };

  const strengthColor = (strength: number) => {
    if (strength <= 2) return "bg-red-500";
    if (strength <= 4) return "bg-yellow-500";
    return "bg-green-500";
  };

  const passwordStrengthIndicator = (
    <div className="flex mt-2 items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className={`h-1.5 flex-1 rounded-full ${i < strength ? strengthColor(strength) : 'bg-muted'}`}
        />
      ))}
    </div>
  );
  
  const handleSocialLogin = (provider: string) => {
    toast({
      title: `Logging in with ${provider}...`,
      description: "This is a placeholder for the OAuth flow.",
    });
  };
  
  const handleForgotPassword = () => {
    toast({
      title: "Forgot Password",
      description: "Password reset functionality is not yet implemented.",
    });
  };

  const handlePolicyClick = (policy: string) => {
     toast({
      title: `Viewing ${policy}`,
      description: `This is a placeholder for the ${policy} page.`,
    });
  }


  return (
    <div className="relative w-full h-screen flex items-center justify-center p-4 bg-background animated-gradient">
       <div className="absolute top-8 left-8 flex items-center gap-2 text-foreground">
          <SynergySphereLogo className="h-8 w-8" />
          <h1 className="font-headline text-2xl font-bold">SynergySphere</h1>
        </div>

      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="hidden md:flex flex-col items-center justify-center text-center p-8">
            <Image
                src="https://picsum.photos/800/600"
                alt="Collaboration"
                width={800}
                height={600}
                className="rounded-2xl shadow-2xl object-cover"
                data-ai-hint="teamwork collaboration"
            />
             <h2 className="font-headline text-3xl font-bold mt-8 text-foreground">
                Unlock Your Team's Potential
            </h2>
            <p className="text-muted-foreground mt-2 max-w-sm">
                Collaborate, innovate, and achieve more together. SynergySphere is where great ideas come to life.
            </p>
        </div>
        <Tabs defaultValue="login" className="w-full max-w-md mx-auto">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
          </TabsList>
          <TabsContent value="login">
            <Card className="bg-card/80 backdrop-blur-sm border-border/20 shadow-xl">
              <CardHeader className="text-center">
                <CardTitle className="font-headline text-2xl">Welcome Back!</CardTitle>
                <CardDescription>
                  Enter your credentials to access your account.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email-login">Email</Label>
                  <div className="relative">
                     <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                     <Input id="email-login" type="email" placeholder="name@example.com" required className="pl-10" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password-login">Password</Label>
                    <Button variant="link" size="sm" className="p-0 h-auto" onClick={handleForgotPassword}>
                      Forgot password?
                    </Button>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="password-login" type="password" required className="pl-10" />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex flex-col gap-4">
                <Link href="/dashboard" className="w-full">
                  <Button className="w-full">Login</Button>
                </Link>
                 <div className="relative w-full">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">
                      Or continue with
                    </span>
                  </div>
                </div>
                 <div className="grid grid-cols-2 gap-4 w-full">
                    <Button variant="outline" onClick={() => handleSocialLogin('Github')}><Github className="mr-2 h-4 w-4" /> Github</Button>
                    <Button variant="outline" onClick={() => handleSocialLogin('Google')}>
                    <svg className="mr-2 h-4 w-4" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Google</title><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.02 1.02-2.3 1.62-3.96 1.62-3.36 0-6.1-2.82-6.1-6.2s2.74-6.2 6.1-6.2c1.8 0 3.06.72 3.96 1.62l2.34-2.34C18.48 2.36 15.86.92 12.48.92c-5.34 0-9.68 4.34-9.68 9.68s4.34 9.68 9.68 9.68c2.82 0 5.16-1 6.9-2.72 1.74-1.74 2.52-4.14 2.52-6.52 0-.6-.05-1.15-.14-1.68l-9.3-.02z"/></svg> 
                        Google
                    </Button>
                </div>
              </CardFooter>
            </Card>
          </TabsContent>
          <TabsContent value="signup">
            <Card className="bg-card/80 backdrop-blur-sm border-border/20 shadow-xl">
              <CardHeader className="text-center">
                <CardTitle className="font-headline text-2xl">Create an Account</CardTitle>
                <CardDescription>
                  Join us and start collaborating in minutes.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name-signup">Full Name</Label>
                   <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="name-signup" placeholder="John Doe" required className="pl-10" />
                  </div>
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="username-signup">Username</Label>
                   <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="username-signup" placeholder="johndoe" required className="pl-10" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email-signup">Email</Label>
                   <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="email-signup" type="email" placeholder="name@example.com" required className="pl-10" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password-signup">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="password-signup" type="password" required className="pl-10" value={password} onChange={handlePasswordChange} />
                  </div>
                  {passwordStrengthIndicator}
                </div>
              </CardContent>
              <CardFooter className="flex flex-col gap-4">
                 <Link href="/onboarding" className="w-full">
                  <Button className="w-full">Sign Up</Button>
                </Link>
                 <p className="px-8 text-center text-sm text-muted-foreground">
                    By clicking continue, you agree to our{" "}
                    <Button variant="link" size="sm" className="p-0 h-auto" onClick={() => handlePolicyClick("Terms of Service")}>
                      Terms of Service
                    </Button>{" "}
                    and{" "}
                    <Button variant="link" size="sm" className="p-0 h-auto" onClick={() => handlePolicyClick("Privacy Policy")}>
                      Privacy Policy
                    </Button>
                    .
                </p>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
