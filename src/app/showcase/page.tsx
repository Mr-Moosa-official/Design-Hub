import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function ShowcasePage() {
  const projectImages = PlaceHolderImages.filter(p => p.id.startsWith("project"));
  return (
    <div className="container py-12">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl">
          Showcase
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-xl">
          Explore real-world projects built with DesignHub to see our components in action and get inspired for your next creation.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <Card key={project.id} className="group overflow-hidden transform hover:-translate-y-1 transition-transform duration-300 hover:shadow-xl">
            <div className="overflow-hidden">
                <Image
                alt={project.title}
                className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
                height={300}
                src={projectImages.find(p => p.id === project.imageUrlId)?.imageUrl || "/placeholder.svg"}
                width={400}
                data-ai-hint={projectImages.find(p => p.id === project.imageUrlId)?.imageHint}
                />
            </div>
            <CardHeader>
              <CardTitle className="font-headline">{project.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
