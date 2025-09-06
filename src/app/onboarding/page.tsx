
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Briefcase, Building, Check, Code, Handshake, PenTool, School, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const roles = [
    { icon: School, title: "Student", description: "Learning and exploring new tools." },
    { icon: Code, title: "Developer", description: "Building and shipping code." },
    { icon: PenTool, title: "Designer", description: "Creating and designing assets." },
    { icon: Briefcase, title: "Project Manager", description: "Organizing and leading projects." },
];

const teamSizes = [
    { icon: Users, title: "Just Me", description: "A solo powerhouse." },
    { icon: Users, title: "2-10", description: "A small, agile team." },
    { icon: Users, title: "11-50", description: "A growing startup." },
    { icon: Users, title: "50+", description: "A large organization." },
];

const useCases = [
    { icon: Briefcase, title: "Project Management", description: "To plan and track work." },
    { icon: Handshake, title: "Client Collaboration", description: "To work with external partners." },
    { icon: Code, title: "Software Development", description: "To manage dev cycles." },
    { icon: PenTool, title: "Design Projects", description: "To centralize creative assets." },
];


export default function OnboardingPage() {
    const router = useRouter();
    const { toast } = useToast();
    const [step, setStep] = useState(1);
    const [preferences, setPreferences] = useState({
        role: "",
        teamSize: "",
        useCase: "",
    });

    const totalSteps = 3;
    const progress = (step / totalSteps) * 100;

    const handleSelect = (key: keyof typeof preferences, value: string) => {
        setPreferences(prev => ({ ...prev, [key]: value }));
        setTimeout(() => {
            if (step < totalSteps) {
                setStep(s => s + 1);
            }
        }, 300);
    };

    const handleFinish = () => {
        // Save preferences to localStorage to be used on the dashboard
        localStorage.setItem("onboardingRole", preferences.role);
        localStorage.setItem("onboardingTeamSize", preferences.teamSize);
        localStorage.setItem("onboardingUseCase", preferences.useCase);

        toast({
            title: "Setup Complete!",
            description: "Your personalized dashboard is ready.",
        });
        router.push("/dashboard");
    }

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <StepLayout title="What is your role?" description="This will help us tailor your experience.">
                        <OptionsGrid
                            options={roles}
                            selected={preferences.role}
                            onSelect={(value) => handleSelect("role", value)}
                        />
                    </StepLayout>
                );
            case 2:
                return (
                    <StepLayout title="How big is your team?" description="Let us know the size of your crew.">
                         <OptionsGrid
                            options={teamSizes}
                            selected={preferences.teamSize}
                            onSelect={(value) => handleSelect("teamSize", value)}
                        />
                    </StepLayout>
                );
            case 3:
                return (
                    <StepLayout title="What's your main goal?" description="Tell us what you want to achieve with SynergySphere.">
                        <OptionsGrid
                            options={useCases}
                            selected={preferences.useCase}
                            onSelect={(value) => handleSelect("useCase", value)}
                        />
                    </StepLayout>
                );
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-2xl">
                 <div className="mb-8">
                     <Progress value={progress} className="w-full h-2 mb-2" />
                     <p className="text-sm text-muted-foreground text-center">Step {step} of {totalSteps}</p>
                 </div>
                <div className="relative">
                    {step > 1 && (
                        <Button variant="ghost" size="icon" className="absolute -left-16 top-1/2 -translate-y-1/2" onClick={() => setStep(s => s - 1)}>
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    )}
                    {renderStep()}
                </div>

                {step === totalSteps && preferences.useCase && (
                     <div className="mt-8 flex justify-center">
                        <Button size="lg" onClick={handleFinish}>
                            Finish Setup & Go to Dashboard
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
}

function StepLayout({ title, description, children }: { title: string, description: string, children: React.ReactNode }) {
    return (
        <Card className="w-full">
            <CardHeader className="text-center">
                <CardTitle className="text-3xl font-headline">{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent>
                {children}
            </CardContent>
        </Card>
    );
}

type Option = { icon: React.ElementType, title: string, description: string };

function OptionsGrid({ options, selected, onSelect }: { options: Option[], selected: string, onSelect: (title: string) => void }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {options.map((option) => (
                <div
                    key={option.title}
                    className={cn(
                        "p-6 rounded-lg border-2 cursor-pointer transition-all duration-200 flex items-center gap-4 relative",
                        selected === option.title
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                    )}
                    onClick={() => onSelect(option.title)}
                >
                    <option.icon className="h-8 w-8 text-primary" />
                    <div>
                        <h3 className="font-semibold text-lg">{option.title}</h3>
                        <p className="text-sm text-muted-foreground">{option.description}</p>
                    </div>
                     {selected === option.title && (
                        <div className="absolute top-2 right-2 h-6 w-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center">
                            <Check className="h-4 w-4" />
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}
