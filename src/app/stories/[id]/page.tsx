import Image from 'next/image';
import { notFound } from 'next/navigation';

import { stories } from '@/lib/placeholder-data';
import DonationButton from '@/components/donation-button';
import StorySummarizer from '@/components/story/story-summarizer';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';

export function generateStaticParams() {
  return stories.map((story) => ({
    id: story.id,
  }));
}

export default function StoryDetailPage({ params }: { params: { id: string } }) {
  const story = stories.find((s) => s.id === params.id);

  if (!story) {
    notFound();
  }

  return (
    <article className="container py-12 md:py-16">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <Badge variant="secondary" className="mb-4">Story</Badge>
          <h1 className="text-4xl md:text-5xl font-bold font-headline">{story.title}</h1>
          <div className="mt-4 flex items-center gap-4">
            <Avatar>
              <AvatarImage src={`https://api.dicebear.com/8.x/initials/svg?seed=${story.author}`} />
              <AvatarFallback>{story.author.charAt(0)}</AvatarFallback>
            </Avatar>
            <p className="text-muted-foreground">By {story.author}</p>
          </div>
        </div>

        <div className="relative h-[300px] md:h-[450px] w-full mb-8 rounded-lg overflow-hidden shadow-lg">
          <Image
            src={story.image.imageUrl}
            alt={story.image.description}
            fill
            className="object-cover"
            data-ai-hint={story.image.imageHint}
            priority
          />
        </div>

        <div className="prose prose-lg max-w-none text-foreground/80 dark:prose-invert">
          <p className="lead text-xl italic text-foreground/90">{story.excerpt}</p>
          <Separator className="my-8" />
          {story.storyText.split('\\n\\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <Separator className="my-12" />

        <div className="rounded-lg bg-card p-6 md:p-8 shadow-sm border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="md:col-span-2">
              <h2 className="text-2xl font-bold font-headline">Help Write a Brighter Chapter</h2>
              <p className="mt-2 text-muted-foreground">
                Your donation can provide immediate relief and long-term support, empowering individuals like {story.author} to build a better future.
              </p>
            </div>
            <div className="flex flex-col gap-4 items-stretch md:items-end">
              <DonationButton size="lg" className="w-full md:w-auto" />
              <StorySummarizer storyText={story.storyText} />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
