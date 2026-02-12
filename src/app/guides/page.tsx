import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { guides } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight } from "lucide-react";

export default function GuidesPage() {
  const guideImages = PlaceHolderImages.filter(p => p.id.startsWith("guide"));
  
  return (
    <div className="container py-12">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl">
          Guides & Tutorials
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-xl">
          Your one-stop resource for learning everything about DesignHub, from getting started to advanced customization.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {guides.map((guide) => (
          <Link href="#" key={guide.id} className="group">
            <Card className="h-full overflow-hidden transform hover:-translate-y-1 transition-transform duration-300 hover:shadow-xl">
              <div className="overflow-hidden">
                <Image
                  alt={guide.title}
                  className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  height={300}
                  src={guideImages.find(p => p.id === guide.imageUrlId)?.imageUrl || "/placeholder.svg"}
                  width={400}
                  data-ai-hint={guideImages.find(p => p.id === guide.imageUrlId)?.imageHint}
                />
              </div>
              <CardHeader>
                <Badge variant="secondary" className="w-fit mb-2">{guide.category}</Badge>
                <CardTitle className="font-headline text-xl">{guide.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  {guide.description}
                </p>
                <div className="mt-4 text-primary font-semibold flex items-center group-hover:underline">
                    Read more <ArrowRight className="ml-2 size-4" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
