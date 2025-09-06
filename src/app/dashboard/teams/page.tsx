
"use client";

import { useState } from "react";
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
import { Github, Linkedin, Mail, PlusCircle, Twitter } from "lucide-react"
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


const teamMembers = [
  {
    name: "Alex Ray",
    role: "Lead Developer",
    avatar: "https://picsum.photos/id/10/200",
    fallback: "AR",
    bio: "Building the future, one line of code at a time. Passionate about AI and open source.",
    social: {
      twitter: "#",
      linkedin: "#",
      github: "#",
    },
  },
  {
    name: "Jordan Lee",
    role: "UX/UI Designer",
    avatar: "https://picsum.photos/id/11/200",
    fallback: "JL",
    bio: "Crafting intuitive and beautiful user experiences. Believer in human-centered design.",
     social: {
      twitter: "#",
      linkedin: "#",
      github: "#",
    },
  },
  {
    name: "Casey Smith",
    role: "Project Manager",
    avatar: "https://picsum.photos/id/12/200",
    fallback: "CS",
    bio: "Guiding teams to success with clear communication and agile methodologies.",
     social: {
      twitter: "#",
      linkedin: "#",
      github: "#",
    },
  },
  {
    name: "Taylor Green",
    role: "Frontend Developer",
    avatar: "https://picsum.photos/id/13/200",
    fallback: "TG",
    bio: "Bringing designs to life with React and modern web technologies.",
     social: {
      twitter: "#",
      linkedin: "#",
      github: "#",
    },
  },
  {
    name: "Morgan Brown",
    role: "Backend Developer",
    avatar: "https://picsum.photos/id/14/200",
    fallback: "MB",
    bio: "Architecting robust and scalable systems. Expert in Node.js and cloud infrastructure.",
     social: {
      twitter: "#",
      linkedin: "#",
      github: "#",
    },
  },
  {
    name: "Jamie Johnson",
    role: "QA Engineer",
    avatar: "https://picsum.photos/id/15/200",
    fallback: "JJ",
    bio: "Ensuring quality and reliability. If there's a bug, I'll find it.",
     social: {
      twitter: "#",
      linkedin: "#",
      github: "#",
    },
  },
]

export default function TeamsPage() {
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");

  const handleInvite = () => {
    if (inviteEmail && inviteEmail.includes('@')) {
      toast({
        title: "Invitation Sent!",
        description: `An invitation has been sent to ${inviteEmail}.`,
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
    </div>
  )
}
