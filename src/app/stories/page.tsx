import { stories } from "@/lib/placeholder-data";
import StoryCard from "@/components/story/story-card";

export default function StoriesPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">
          Stories of Hope & Resilience
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-muted-foreground">
          Every story is a unique journey. Explore the experiences of individuals
          and communities we support.
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {stories.map((story) => (
          <StoryCard key={story.id} story={story} />
        ))}
      </div>
    </div>
  );
}
