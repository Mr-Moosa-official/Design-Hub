import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { reviews } from "@/lib/data";
import { StarRating } from "@/components/star-rating";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function ReviewsPage() {
  const userAvatars = PlaceHolderImages.filter(p => p.id.startsWith("user"));
  
  return (
    <div className="container py-12">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl">
          What Our Users Say
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-xl">
          Read reviews and testimonials from developers and designers who love using DesignHub to build their projects.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review) => (
          <Card key={review.id} className="flex flex-col justify-between">
            <CardContent className="pt-6">
              <StarRating rating={review.rating} />
              <p className="mt-4 text-muted-foreground">"{review.text}"</p>
            </CardContent>
            <CardHeader className="flex flex-row items-center gap-4 pt-0">
              <Avatar>
                <AvatarImage src={userAvatars.find(p => p.id === review.avatarId)?.imageUrl} alt={review.user} />
                <AvatarFallback>{review.user.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-semibold">{review.user}</p>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
