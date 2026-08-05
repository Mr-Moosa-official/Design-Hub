import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Bot, Code, Component, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { projects, reviews } from "@/lib/data";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const featureCards = [
  {
    icon: <Component className="size-8 text-primary" />,
    title: "Component Library",
    description: "Browse an extensive library of UI components with live previews and interactive demos.",
  },
  {
    icon: <Code className="size-8 text-primary" />,
    title: "Code Snippets",
    description: "Quickly copy and paste code snippets for each component, available in multiple frameworks.",
  },
  {
    icon: <Bot className="size-8 text-primary" />,
    title: "AI Style Suggestions",
    description: "Leverage our AI to analyze your designs and suggest relevant components.",
  },
  {
    icon: <Star className="size-8 text-primary" />,
    title: "Community Reviews",
    description: "Read reviews and ratings from other users, and leave your own feedback.",
  },
];

export default function Home() {
  const projectImages = PlaceHolderImages.filter(p => p.id.startsWith("project"));
  const userAvatars = PlaceHolderImages.filter(p => p.id.startsWith("user"));

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <section className="w-full py-20 md:py-32 lg:py-40 bg-card">
        <div className="container px-4 md:px-6 text-center">
          <Badge variant="outline" className="mb-4">
            Live Demo • AI Design System • Open Source
          </Badge>
          <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            Build Better, Faster with DesignHub
          </h1>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-6">
            A modern, interactive reference app showcasing an open-source design system.
            Everything you need to create beautiful, consistent, and recruiter-friendly user experiences.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/components">
                Explore Components <ArrowRight className="ml-2 size-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="https://design-hub-7d4o.vercel.app" target="_blank" rel="noreferrer">
                View Live Demo <ArrowRight className="ml-2 size-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="https://github.com/Mr-Moosa-official/Design-Hub" target="_blank" rel="noreferrer">
                View GitHub Repo <ArrowRight className="ml-2 size-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/ai-stylist">
                Get AI Suggestions <Bot className="ml-2 size-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="w-full py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {featureCards.map((feature, index) => (
              <Card key={index} className="flex flex-col items-center text-center p-6">
                <div className="mb-4 rounded-full bg-primary/10 p-4">{feature.icon}</div>
                <h3 className="text-xl font-headline font-semibold">{feature.title}</h3>
                <p className="mt-2 text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-16 md:py-24 bg-card">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Real-World Examples
            </h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              Explore projects built with the DesignHub to see best practices in action.
            </p>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 py-12 sm:grid-cols-2 md:grid-cols-3">
            {projects.slice(0, 3).map((project, index) => (
              <Link href="/showcase" key={project.id} className="group">
                <Card className="overflow-hidden h-full">
                  <Image
                    alt={project.title}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    height={300}
                    src={projectImages.find(p => p.id === `project-${index + 1}`)?.imageUrl || "/placeholder.svg"}
                    width={400}
                    data-ai-hint={projectImages.find(p => p.id === `project-${index + 1}`)?.imageHint}
                  />
                  <CardContent className="p-4">
                    <h3 className="font-headline font-semibold">{project.title}</h3>
                    <p className="text-sm text-muted-foreground">{project.description}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Button asChild variant="link">
              <Link href="/showcase">
                View all projects <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      
      <section className="w-full py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <h2 className="text-3xl font-headline font-bold tracking-tighter text-center sm:text-4xl md:text-5xl mb-12">
            Loved by Developers Everywhere
          </h2>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-4xl mx-auto"
          >
            <CarouselContent>
              {reviews.map((review, index) => (
                <CarouselItem key={review.id} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <Card className="h-full flex flex-col justify-between">
                      <CardContent className="pt-6">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`size-5 ${i < review.rating ? 'fill-primary text-primary' : 'fill-muted-foreground/50 text-muted-foreground/50'}`} />
                          ))}
                        </div>
                        <p className="mt-4 text-muted-foreground">"{review.text}"</p>
                      </CardContent>
                      <CardHeader className="flex flex-row items-center gap-4 pt-0">
                        <Avatar>
                          <AvatarImage src={userAvatars.find(p => p.id === `user-${index + 1}`)?.imageUrl} alt={review.user} />
                          <AvatarFallback>{review.user.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle className="text-base font-medium">{review.user}</CardTitle>
                        </div>
                      </CardHeader>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </section>

      <section className="w-full py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container flex flex-col items-center gap-4 px-4 text-center md:px-6">
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Ready to Dive In?
          </h2>
          <p className="mx-auto max-w-[600px] md:text-xl">
            Start exploring components, guides, and our powerful AI stylist today.
          </p>
          <Button asChild size="lg" variant="secondary" className="mt-4 bg-primary-foreground text-primary hover:bg-primary-foreground/90">
            <Link href="/components">Get Started</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
