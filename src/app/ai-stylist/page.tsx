"use client";

import { useFormStatus } from "react-dom";
import Image from "next/image";
import { Bot, Loader2, UploadCloud, Lightbulb, Component, Code } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { getAiSuggestions } from "./actions";
import { CodeBlock } from "@/components/code-block";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useActionState, ChangeEvent, useState } from "react";
import { useToast } from "@/hooks/use-toast";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Analyzing...
        </>
      ) : (
        <>
          <Bot className="mr-2 h-4 w-4" />
          Get Suggestions
        </>
      )}
    </Button>
  );
}

export default function AiStylistPage() {
    const { toast } = useToast();
    const [previewImage, setPreviewImage] = useState<string | null>(null);
    const [imageAsDataUri, setImageAsDataUri] = useState<string>("");

    const initialState = { message: "", suggestions: null, error: false };
    const [state, formAction] = useActionState(getAiSuggestions, initialState);
    
    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (loadEvent) => {
                const result = loadEvent.target?.result;
                if(typeof result === 'string') {
                    setPreviewImage(result);
                    setImageAsDataUri(result);
                }
            };
            reader.readAsDataURL(file);
        }
    };


  const placeholderImage = PlaceHolderImages.find(p => p.id === "ai-stylist-placeholder");

  return (
    <div className="container py-12">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl">
          AI Stylist
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-xl">
          Get expert design feedback and component suggestions powered by AI. Describe your project and upload a screenshot to get started.
        </p>
      </div>

      <div className="grid gap-12 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Describe Your Project</CardTitle>
            <CardDescription>
              The more detail you provide, the better the suggestions will be.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={formAction} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="projectDescription">Project Description</Label>
                <Textarea id="projectDescription" name="projectDescription" placeholder="e.g., A mobile app for tracking personal fitness goals..." required rows={4} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="currentDesignGoals">Design Goals / Challenges</Label>
                <Textarea id="currentDesignGoals" name="currentDesignGoals" placeholder="e.g., We want a clean, motivating UI but are struggling with data visualization..." required rows={4}/>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="colorScheme">Color Scheme</Label>
                    <Input id="colorScheme" name="colorScheme" placeholder="e.g., Earthy tones, minimalist black & white" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="typography">Typography</Label>
                    <Input id="typography" name="typography" placeholder="e.g., A modern sans-serif" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="targetAudience">Target Audience</Label>
                <Input id="targetAudience" name="targetAudience" placeholder="e.g., Young professionals, fitness enthusiasts" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="designImage">Upload a Design (Optional)</Label>
                <div className="border-2 border-dashed border-muted rounded-lg p-6 flex flex-col items-center justify-center text-center">
                    <Image src={previewImage || placeholderImage?.imageUrl || "/placeholder.svg"} alt="Design preview" width={300} height={168} className="mb-4 rounded-md object-cover" data-ai-hint={placeholderImage?.imageHint}/>
                    <UploadCloud className="h-10 w-10 text-muted-foreground mb-2" />
                    <p className="text-muted-foreground text-sm mb-2">Drag & drop or click to upload</p>
                    <Input id="designImage-upload" name="designImage-upload" type="file" className="sr-only" onChange={handleImageChange} accept="image/*"/>
                    <Button type="button" variant="secondary" onClick={() => document.getElementById('designImage-upload')?.click()}>Browse File</Button>
                </div>
                <input type="hidden" name="designImage" value={imageAsDataUri} />
              </div>
              <SubmitButton />
            </form>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <h2 className="text-3xl font-headline font-bold">Suggestions</h2>
            {state.suggestions ? (
                <div className="space-y-6">
                    <Alert>
                        <Lightbulb className="h-4 w-4" />
                        <AlertTitle className="font-headline">Overall Feedback</AlertTitle>
                        <AlertDescription>{state.suggestions.overallFeedback}</AlertDescription>
                    </Alert>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center"><Component className="mr-2"/>Suggested Components</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <Accordion type="single" collapsible className="w-full">
                                {state.suggestions.suggestedComponents.map((item, index) => (
                                    <AccordionItem value={`item-${index}`} key={index}>
                                        <AccordionTrigger className="font-headline">{item.componentName} <span className="text-sm text-muted-foreground font-body ml-2">({item.category})</span></AccordionTrigger>
                                        <AccordionContent className="space-y-4">
                                            <p className="text-muted-foreground">{item.reasoning}</p>
                                            <div>
                                                <h4 className="font-semibold mb-2 flex items-center"><Code className="mr-2 size-4"/>Usage Example</h4>
                                                <CodeBlock code={item.usageExample} />
                                            </div>
                                            <div>
                                                 <h4 className="font-semibold mb-2">Best Practices</h4>
                                                 <ul className="list-disc list-inside text-muted-foreground space-y-1">
                                                     {item.bestPractices.map((practice, i) => <li key={i}>{practice}</li>)}
                                                 </ul>
                                            </div>
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </CardContent>
                    </Card>

                    <Card>
                         <CardHeader>
                            <CardTitle className="font-headline">Design Principles</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                                {state.suggestions.designPrinciplesToConsider.map((principle, index) => (
                                    <li key={index}>{principle}</li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>

                </div>
            ) : (
                <Card className="flex flex-col items-center justify-center p-12 text-center h-full">
                    <Bot className="h-16 w-16 text-muted-foreground mb-4" />
                    <h3 className="text-xl font-headline font-semibold">Awaiting Your Brilliance</h3>
                    <p className="text-muted-foreground mt-2">Fill out the form to get personalized design suggestions from our AI assistant.</p>
                </Card>
            )}
        </div>
      </div>
    </div>
  );
}
