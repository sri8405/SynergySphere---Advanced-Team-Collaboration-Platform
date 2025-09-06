
"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Camera, Moon, Sun, Upload } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useState, useRef } from "react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { toast } from "@/hooks/use-toast"
import { Separator } from "@/components/ui/separator"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"


const profileFormSchema = z.object({
  name: z
    .string()
    .min(2, {
      message: "Name must be at least 2 characters.",
    })
    .max(30, {
      message: "Name must not be longer than 30 characters.",
    }),
  email: z
    .string({
      required_error: "Please select an email to display.",
    })
    .email(),
})

type ProfileFormValues = z.infer<typeof profileFormSchema>

const defaultValues: Partial<ProfileFormValues> = {
  name: "Jane Doe",
  email: "jane.doe@example.com",
}

const notificationsFormSchema = z.object({
  communication_emails: z.boolean().default(false).optional(),
  social_emails: z.boolean().default(true).optional(),
  marketing_emails: z.boolean().default(false).optional(),
  security_emails: z.boolean().default(true).optional(),
})

type NotificationsFormValues = z.infer<typeof notificationsFormSchema>


export default function SettingsPage() {
  const { setTheme, theme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [avatarUrl, setAvatarUrl] = useState("https://picsum.photos/100")
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isCameraDialogOpen, setIsCameraDialogOpen] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);


  const profileForm = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues,
    mode: "onChange",
  })

  const notificationsForm = useForm<NotificationsFormValues>({
    resolver: zodResolver(notificationsFormSchema),
    defaultValues: {
      communication_emails: true,
      marketing_emails: false,
      social_emails: true,
      security_emails: true,
    },
  })

  useEffect(() => {
    setMounted(true)
    const storedAvatar = localStorage.getItem('avatarUrl');
    if (storedAvatar) {
        setAvatarUrl(storedAvatar);
    }
  }, [])
  
  const updateAvatar = (url: string) => {
    setAvatarUrl(url);
    localStorage.setItem('avatarUrl', url);
    // Dispatch a storage event to notify other components like the layout
    window.dispatchEvent(new Event('storage'));
  }

  useEffect(() => {
    if (isCameraDialogOpen) {
      const getCameraPermission = async () => {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: true });
          setHasCameraPermission(true);
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        } catch (error) {
          console.error('Error accessing camera:', error);
          setHasCameraPermission(false);
          toast({
            variant: 'destructive',
            title: 'Camera Access Denied',
            description: 'Please enable camera permissions in your browser settings to use this app.',
          });
        }
      };
      getCameraPermission();
    } else {
      // Stop camera stream when dialog is closed
       if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    }
  }, [isCameraDialogOpen, toast]);


  function onProfileSubmit(data: ProfileFormValues) {
    toast({
      title: "Profile updated!",
      description: "Your profile information has been successfully updated.",
    })
  }
  
  function onNotificationsSubmit(data: NotificationsFormValues) {
    toast({
      title: "Notifications updated!",
      description: "Your notification settings have been saved.",
    })
  }
  
  const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          updateAvatar(e.target.result as string);
          toast({
            title: "Profile picture updated!",
            description: "Your new avatar has been set.",
          });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCapture = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/png');
        updateAvatar(dataUrl);
        toast({
          title: "Profile picture captured!",
          description: "Your new avatar has been set.",
        });
        setIsCameraDialogOpen(false);
      }
    }
  };


  if (!mounted) {
    return null
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account settings and set e-mail preferences.
        </p>
      </div>
      <Separator />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
           <h3 className="text-lg font-medium font-headline">Profile</h3>
           <p className="text-sm text-muted-foreground">This is how others will see you on the site.</p>
        </div>
        <div className="lg:col-span-2">
           <Card>
            <CardContent className="pt-6">
              <Form {...profileForm}>
                <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-8">
                  <FormItem>
                    <FormLabel>Profile Picture</FormLabel>
                    <div className="flex items-center gap-4">
                      <Avatar className="h-20 w-20">
                        <AvatarImage src={avatarUrl} alt="@user" />
                        <AvatarFallback>JD</AvatarFallback>
                      </Avatar>
                      <input
                        type="file"
                        accept="image/png, image/jpeg, image/gif"
                        ref={fileInputRef}
                        onChange={handleAvatarChange}
                        className="hidden"
                      />
                       <Dialog open={isCameraDialogOpen} onOpenChange={setIsCameraDialogOpen}>
                        <DialogTrigger asChild>
                           <Button type="button" variant="outline">
                            <Camera className="mr-2 h-4 w-4" />
                            Change
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Update Profile Picture</DialogTitle>
                             <DialogDescription>
                              Position your face in the frame and capture a new photo.
                            </DialogDescription>
                          </DialogHeader>
                          <div className="flex flex-col items-center gap-4">
                             <div className="w-full aspect-video bg-muted rounded-md overflow-hidden flex items-center justify-center">
                                <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                             </div>
                              {hasCameraPermission === false && (
                                  <Alert variant="destructive">
                                      <AlertTitle>Camera Access Required</AlertTitle>
                                      <AlertDescription>
                                        Please allow camera access in your browser to use this feature.
                                      </AlertDescription>
                                  </Alert>
                              )}
                          </div>
                          <DialogFooter>
                            <Button variant="ghost" onClick={() => setIsCameraDialogOpen(false)}>Cancel</Button>
                            <Button onClick={handleCapture} disabled={!hasCameraPermission}>
                              <Camera className="mr-2 h-4 w-4" />
                              Capture
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                      <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()}>
                        <Upload className="mr-2 h-4 w-4"/>
                        Upload
                      </Button>
                    </div>
                  </FormItem>

                  <FormField
                    control={profileForm.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Your name" {...field} />
                        </FormControl>
                        <FormDescription>
                          This is the name that will be displayed on your profile and in emails.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={profileForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="Your email" {...field} />
                        </FormControl>
                        <FormDescription>
                          This is your primary email address for all communication.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit">Update profile</Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
       <Separator />

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
           <h3 className="text-lg font-medium font-headline">Notifications</h3>
           <p className="text-sm text-muted-foreground">Configure how you receive notifications.</p>
          </div>
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Email Notifications</CardTitle>
                <CardDescription>
                  Choose which types of emails you want to receive.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                 <Form {...notificationsForm}>
                  <form onSubmit={notificationsForm.handleSubmit(onNotificationsSubmit)} className="space-y-8">
                    <FormField
                      control={notificationsForm.control}
                      name="communication_emails"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                          <div className="space-y-0.5">
                            <FormLabel className="text-base">
                              Communication emails
                            </FormLabel>
                            <FormDescription>
                              Receive emails about your account activity.
                            </FormDescription>
                          </div>
                          <FormControl>
                            <Switch
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                     <FormField
                      control={notificationsForm.control}
                      name="social_emails"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                          <div className="space-y-0.5">
                            <FormLabel className="text-base">
                              Social emails
                            </FormLabel>
                            <FormDescription>
                              Receive emails for friend requests, new followers, and more.
                            </FormDescription>
                          </div>
                          <FormControl>
                            <Switch
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={notificationsForm.control}
                      name="marketing_emails"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                          <div className="space-y-0.5">
                            <FormLabel className="text-base">
                              Marketing emails
                            </FormLabel>
                            <FormDescription>
                              Receive emails about new products, features, and special offers.
                            </FormDescription>
                          </div>
                          <FormControl>
                            <Switch
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                     <FormField
                      control={notificationsForm.control}
                      name="security_emails"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                          <div className="space-y-0.5">
                            <FormLabel className="text-base">
                              Security emails
                            </FormLabel>
                            <FormDescription>
                              Receive emails about your account security.
                            </FormDescription>
                          </div>
                          <FormControl>
                            <Switch
                              checked={field.value}
                              onCheckedChange={field.onChange}
                              disabled
                              aria-readonly
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <Button type="submit">Update notifications</Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
       </div>

       <Separator />

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
           <h3 className="text-lg font-medium font-headline">Appearance</h3>
           <p className="text-sm text-muted-foreground">Customize the look and feel of the application.</p>
          </div>
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Display Theme</CardTitle>
                <CardDescription>
                  Choose between a light or dark theme.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Label htmlFor="theme-switch">Theme</Label>
                     <Switch
                      id="theme-switch"
                      checked={theme === 'dark'}
                      onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
                    />
                  </div>
                   <div className="grid grid-cols-2 gap-4">
                    <div
                      className={`cursor-pointer rounded-md border-2 p-4 ${
                        theme === "light" ? "border-primary" : "border-muted"
                      }`}
                      onClick={() => setTheme("light")}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Sun className="h-4 w-4" />
                        <h4 className="font-semibold">Light</h4>
                      </div>
                      <div className="space-y-2 rounded-sm bg-[#ecedef] p-2">
                        <div className="space-y-2 rounded-md bg-white p-2 shadow-sm">
                          <div className="h-2 w-10/12 rounded-lg bg-[#ecedef]" />
                          <div className="h-2 w-full rounded-lg bg-[#ecedef]" />
                        </div>
                        <div className="flex items-center space-x-2 rounded-md bg-white p-2 shadow-sm">
                          <div className="h-4 w-4 rounded-full bg-[#ecedef]" />
                          <div className="h-2 w-full rounded-lg bg-[#ecedef]" />
                        </div>
                      </div>
                    </div>
                     <div
                      className={`cursor-pointer rounded-md border-2 p-4 ${
                        theme === "dark" ? "border-primary" : "border-muted"
                      }`}
                      onClick={() => setTheme("dark")}
                    >
                       <div className="flex items-center gap-2 mb-2">
                        <Moon className="h-4 w-4" />
                        <h4 className="font-semibold">Dark</h4>
                      </div>
                       <div className="space-y-2 rounded-sm bg-slate-950 p-2">
                        <div className="space-y-2 rounded-md bg-slate-800 p-2 shadow-sm">
                          <div className="h-2 w-10/12 rounded-lg bg-slate-400" />
                          <div className="h-2 w-full rounded-lg bg-slate-400" />
                        </div>
                        <div className="flex items-center space-x-2 rounded-md bg-slate-800 p-2 shadow-sm">
                          <div className="h-4 w-4 rounded-full bg-slate-400" />
                          <div className="h-2 w-full rounded-lg bg-slate-400" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
       </div>

    </div>
  )
}
