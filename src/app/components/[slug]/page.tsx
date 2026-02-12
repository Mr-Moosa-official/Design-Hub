import { components, ComponentData } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { StarRating } from "@/components/star-rating";
import { CodeBlock } from "@/components/code-block";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export async function generateStaticParams() {
  return components.map((component) => ({
    slug: component.id,
  }));
}

function getComponentData(slug: string): ComponentData | undefined {
  return components.find((c) => c.id === slug);
}

export default function ComponentDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const component = getComponentData(params.slug);
  const userAvatars = PlaceHolderImages.filter(p => p.id.startsWith("user"));
  const componentImage = PlaceHolderImages.find(p => p.id === `component-${params.slug}`);


  if (!component) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div>
        <Badge variant="secondary" className="mb-2">{component.category}</Badge>
        <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl">
          {component.name}
        </h1>
        <p className="mt-4 max-w-3xl text-muted-foreground md:text-lg">
          {component.longDescription}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
            {component.tags.map(tag => <Badge key={tag} variant="outline">{tag}</Badge>)}
        </div>
      </div>

      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <Tabs defaultValue="preview" className="w-full">
            <TabsList className="m-2">
              <TabsTrigger value="preview">Preview</TabsTrigger>
              <TabsTrigger value="code">Code</TabsTrigger>
              <TabsTrigger value="docs">Docs</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
            </TabsList>
            <TabsContent value="preview" className="mt-0">
                <div className="bg-muted aspect-video w-full flex items-center justify-center p-8">
                {componentImage && (
                    <Image
                        src={componentImage.imageUrl}
                        alt={`Preview of ${component.name}`}
                        width={800}
                        height={450}
                        className="rounded-lg shadow-lg"
                        data-ai-hint={componentImage.imageHint}
                    />
                )}
                </div>
            </TabsContent>
            <TabsContent value="code" className="p-4 md:p-6 mt-0">
              <Tabs defaultValue="react">
                <TabsList>
                  <TabsTrigger value="react">React</TabsTrigger>
                  <TabsTrigger value="vue">Vue</TabsTrigger>
                  <TabsTrigger value="html">HTML</TabsTrigger>
                </TabsList>
                <TabsContent value="react" className="mt-4">
                  <CodeBlock code={component.codeSnippets.react} />
                </TabsContent>
                <TabsContent value="vue" className="mt-4">
                  <CodeBlock code={component.codeSnippets.vue} />
                </TabsContent>
                <TabsContent value="html" className="mt-4">
                  <CodeBlock code={component.codeSnippets.html} />
                </TabsContent>
              </Tabs>
            </TabsContent>
            <TabsContent value="docs" className="p-4 md:p-6 mt-0">
              <Card>
                <CardHeader>
                  <CardTitle>Props</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Prop</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Default</TableHead>
                          <TableHead>Description</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {component.documentation.props.map((prop) => (
                          <TableRow key={prop.name}>
                            <TableCell className="font-mono font-medium">{prop.name}</TableCell>
                            <TableCell className="font-mono text-accent">{prop.type}</TableCell>
                            <TableCell className="font-mono">{prop.defaultValue}</TableCell>
                            <TableCell>{prop.description}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="reviews" className="p-4 md:p-6 mt-0">
                <div className="grid gap-8 md:grid-cols-2">
                    <div className="space-y-6">
                        <h3 className="font-headline text-2xl font-bold">Community Reviews</h3>
                        {component.reviews.map(review => (
                             <Card key={review.id}>
                                <CardHeader className="flex flex-row items-center gap-4">
                                    <Avatar>
                                        <AvatarImage src={userAvatars.find(p => p.id === review.avatar)?.imageUrl} />
                                        <AvatarFallback>{review.user.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-semibold">{review.user}</p>
                                        <StarRating rating={review.rating} starClassName="h-4 w-4" />
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground">{review.text}</p>
                                </CardContent>
                             </Card>
                        ))}
                    </div>
                    <div>
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline">Leave a Review</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <p className="font-medium">Your Rating</p>
                                    <StarRating rating={0} className="cursor-pointer" />
                                </div>
                                <Textarea placeholder="Share your thoughts on this component..." rows={4} />
                            </CardContent>
                            <CardFooter>
                                <Button>Submit Review</Button>
                            </CardFooter>
                        </Card>
                    </div>
                </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
