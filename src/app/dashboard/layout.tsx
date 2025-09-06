
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState, useEffect } from "react";
import {
  Bell,
  Briefcase,
  Home,
  Kanban,
  MessagesSquare,
  Search,
  Settings,
  Users,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarTrigger,
  SidebarMenuBadge,
} from "@/components/ui/sidebar";
import { SynergySphereLogo } from "@/components/icons";
import { useToast } from "@/hooks/use-toast";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { toast } = useToast();
  const [projectNotifications, setProjectNotifications] = useState(0);
  const [chatNotifications, setChatNotifications] = useState(0);
  const [avatarUrl, setAvatarUrl] = useState("https://picsum.photos/100");

  useEffect(() => {
    if (pathname.startsWith('/dashboard/projects')) {
      setProjectNotifications(0);
    }
    if (pathname.startsWith('/dashboard/chat')) {
      setChatNotifications(0);
    }
  }, [pathname]);

  useEffect(() => {
    const handleStorageChange = () => {
      const storedAvatar = localStorage.getItem('avatarUrl');
      if (storedAvatar) {
        setAvatarUrl(storedAvatar);
      }
    };
    
    handleStorageChange(); // Initial load

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const isActive = (href: string) => pathname.startsWith(href) && (href !== '/dashboard' || pathname === '/dashboard');

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get("search");
    if (query) {
      toast({
        title: "Search Submitted",
        description: `You searched for: "${query}"`,
      });
    }
  };

  const getBreadcrumbs = () => {
    const segments = pathname.split('/').filter(Boolean);
    let path = '';
    const breadcrumbs = [];

    // Always add Dashboard link
     if (segments.length > 1) {
       breadcrumbs.push(
        <BreadcrumbItem key="dashboard">
          <BreadcrumbLink asChild>
            <Link href="/dashboard">Dashboard</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
      );
    }
    
    segments.slice(1).forEach((segment, index) => {
      path += `/${segment}`;
      const isLast = index === segments.length - 2;

      // Check if the segment is a project ID (simple check)
      const isProjectId = segment.startsWith('proj-');

      if (!isLast && !isProjectId) {
         breadcrumbs.push(<BreadcrumbSeparator key={`sep-${index}`} />);
         breadcrumbs.push(
            <BreadcrumbItem key={path}>
              <BreadcrumbLink asChild>
                <Link href={`/dashboard${path}`}>{segment.charAt(0).toUpperCase() + segment.slice(1).replace('-', ' ')}</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
         );
      } else if (isLast || isProjectId) {
         breadcrumbs.push(<BreadcrumbSeparator key={`sep-final`} />);
         breadcrumbs.push(
          <BreadcrumbItem key="current">
            <BreadcrumbPage className="capitalize">
              {decodeURIComponent(segment).replace('-', ' ')}
            </BreadcrumbPage>
          </BreadcrumbItem>
        );
      }
    });

    if (segments.length <= 1) {
       breadcrumbs.push(
        <BreadcrumbItem key="current">
            <BreadcrumbPage>Dashboard</BreadcrumbPage>
        </BreadcrumbItem>
       );
    }

    return breadcrumbs;
  };


  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2 p-2">
            <SynergySphereLogo className="w-8 h-8" />
            <span className="text-xl font-bold font-headline">SynergySphere</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isActive('/dashboard')}>
                <Link href="/dashboard">
                  <Home />
                  Dashboard
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isActive('/dashboard/projects')}>
                <Link href="/dashboard/projects">
                  <Briefcase />
                  Projects
                  {projectNotifications > 0 && <SidebarMenuBadge>{projectNotifications}</SidebarMenuBadge>}
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isActive('/dashboard/tasks')}>
                <Link href="/dashboard/tasks">
                  <Kanban />
                  Tasks
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isActive('/dashboard/chat')}>
                <Link href="/dashboard/chat">
                  <MessagesSquare />
                  Chat
                  {chatNotifications > 0 && <SidebarMenuBadge>{chatNotifications}</SidebarMenuBadge>}
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isActive('/dashboard/teams')}>
                <Link href="/dashboard/teams">
                  <Users />
                  Teams
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isActive('/dashboard/settings')}>
                <Link href="/dashboard/settings">
                  <Settings />
                  Settings
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6 sticky top-0 z-30">
          <SidebarTrigger className="lg:hidden" />
          <Breadcrumb className="hidden md:flex">
            <BreadcrumbList>
              {getBreadcrumbs()}
            </BreadcrumbList>
          </Breadcrumb>
          <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
            <form className="ml-auto flex-1 sm:flex-initial" onSubmit={handleSearchSubmit}>
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  name="search"
                  placeholder="Search projects..."
                  className="pl-8 sm:w-[300px] md:w-[200px] lg:w-[300px] bg-background"
                />
              </div>
            </form>
            <Button variant="ghost" size="icon" className="rounded-full" onClick={() => toast({ title: "Notifications", description: "You have no new notifications." })}>
              <Bell className="h-5 w-5" />
              <span className="sr-only">Toggle notifications</span>
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={avatarUrl} alt="@user" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <span className="sr-only">Toggle user menu</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/settings">Settings</Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => toast({ title: "Support", description: "Support functionality is not yet implemented." })}>
                  Support
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                 <DropdownMenuItem asChild>
                   <Link href="/">Logout</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
