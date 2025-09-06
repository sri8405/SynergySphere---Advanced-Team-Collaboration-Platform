
"use client";

import { useState, useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Github, Linkedin, Mail, PlusCircle, Twitter, Users } from "lucide-react"
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"


type SocialLinks = {
  twitter: string;
  linkedin: string;
  github: string;
}

type TeamMember = {
  name: string;
  role: string;
  avatar: string;
  fallback: string;
  bio: string;
  social: SocialLinks;
}

const initialTeamMembers: TeamMember[] = []

export default function TeamsPage() {
  const { toast } = useToast();
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(initialTeamMembers);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");

  useEffect(() => {
    const storedMembers = localStorage.getItem('teamMembers');
    if (storedMembers) {
      setTeamMembers(JSON.parse(storedMembers));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('teamMembers', JSON.stringify(teamMembers));
  }, [teamMembers]);

  const handleInvite = () => {
    if (inviteEmail && inviteEmail.includes('@')) {
      const name = inviteEmail.split('@')[0].replace('.', ' ').replace(/\b\w/g, l => l.toUpperCase());
      const newMember: TeamMember = {
        name,
        role: "New Member",
        avatar: `https://picsum.photos/seed/${inviteEmail}/200`,
        fallback: name.substring(0, 2).toUpperCase(),
        bio: "This new team member hasn't added a bio yet.",
        social: { twitter: "#", linkedin: "#", github: "#" },
      };
      setTeamMembers(prev => [...prev, newMember]);
      toast({
        title: "Invitation Sent!",
        description: `${name} has been added to the team.`,
      });
      setDialogOpen(false);
      setInviteEmail("");
    } else {
       toast({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
        variant: "destructive"
      });
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">Our Team</h1>
          <p className="text-muted-foreground">
            Meet the talented individuals behind SynergySphere.
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="h-4 w-4 mr-2" />
              Invite Member
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Invite a new member</DialogTitle>
              <DialogDescription>
                Enter the email address of the person you want to invite to your team.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="email" className="text-right">
                  Email
                </Label>
                <div className="col-span-3 relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="email" 
                    type="email"
                    placeholder="name@example.com" 
                    className="pl-10" 
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" onClick={handleInvite}>Send Invitation</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

       {teamMembers.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {teamMembers.map((member) => (
            <Card key={member.name} className="text-center hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="items-center">
                <Avatar className="w-24 h-24 mb-4 border-4 border-background">
                  <AvatarImage src={member.avatar} alt={member.name} />
                  <AvatarFallback>{member.fallback}</AvatarFallback>
                </Avatar>
                <CardTitle className="font-headline">{member.name}</CardTitle>
                <CardDescription>{member.role}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">{member.bio}</p>
              </CardContent>
              <CardFooter className="justify-center gap-2">
                <Button variant="outline" size="icon" asChild>
                  <a href={member.social.twitter} target="_blank" rel="noopener noreferrer"><Twitter className="h-4 w-4" /></a>
                </Button>
                <Button variant="outline" size="icon" asChild>
                  <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin className="h-4 w-4" /></a>
                </Button>
                <Button variant="outline" size="icon" asChild>
                  <a href={member.social.github} target="_blank" rel="noopener noreferrer"><Github className="h-4 w-4" /></a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
         <div className="text-center py-12 border-2 border-dashed rounded-lg flex flex-col items-center">
            <Users className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold">Your Team is Empty</h3>
            <p className="text-muted-foreground mb-4">Invite your first team member to get started.</p>
            <Button onClick={() => setDialogOpen(true)}>
              <PlusCircle className="h-4 w-4 mr-2" />
              Invite a Member
            </Button>
        </div>
      )}
    </div>
  )
}
