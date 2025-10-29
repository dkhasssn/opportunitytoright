
'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { PlaceHolderImages } from '@/lib/placeholder-images';
import { stories } from '@/lib/placeholder-data';
import { Button } from '@/components/ui/button';
import StoryCard from '@/components/story/story-card';
import DonationButton from '@/components/donation-button';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');

  useEffect(() => {
    const style = `
      @keyframes keyframes-fade-in-up {
        from {
          opacity: 0;
          transform: translateY(20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      .animate-fade-in-up {
        animation: keyframes-fade-in-up 0.8s ease-out forwards;
        opacity: 0;
      }
      .animation-delay-300 {
        animation-delay: 0.3s;
      }
      .animation-delay-600 {
        animation-delay: 0.6s;
      }
    `;
    const styleElement = document.createElement('style');
    styleElement.innerHTML = style;
    document.head.appendChild(styleElement);

    return () => {
      document.head.removeChild(styleElement);
    };
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] w-full">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover object-center"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white p-4">
          <h1 className="text-4xl md:text-6xl font-bold font-headline animate-fade-in-up">
            Your Story Matters.
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl animate-fade-in-up animation-delay-300">
            A platform for sharing stories, receiving help, and changing lives. Your voice deserves to be heard, and your generosity can write a new chapter.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 animate-fade-in-up animation-delay-600">
            <Button asChild size="lg">
              <Link href="/stories">Read Stories</Link>
            </Button>
            <DonationButton size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-black" />
          </div>
        </div>
      </section>
      
      {/* Featured Stories Section */}
      <section className="py-12 md:py-20 bg-background">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center font-headline">
            Featured Stories
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-center text-muted-foreground">
            These are the voices of resilience, hope, and humanity. Discover their journeys.
          </p>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {stories.slice(0, 3).map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild variant="outline" size="lg">
              <Link href="/stories">View All Stories</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-12 md:py-20 bg-card">
        <div className="container grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Our Mission</h2>
            <p className="mt-4 text-muted-foreground">
              At Opportunity To Write, we believe in the power of stories to bridge divides and inspire action. We provide a platform for the unheard voices of our communities—the homeless, and those in remote villages—to share their experiences.
            </p>
            <p className="mt-4 text-muted-foreground">
              Our goal is to connect their needs with your compassion, creating a world where everyone has the chance to write their own brighter future. Through donations and volunteering, we can make a tangible impact, together.
            </p>
          </div>
          <div className="flex items-center justify-center">
            <div className="relative w-full max-w-md aspect-square">
               <Image src="https://picsum.photos/seed/400/500/500" alt="Hands holding a pen" data-ai-hint="hands pen" fill className="rounded-lg object-cover shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Get Involved Section */}
      <section className="py-12 md:py-20 bg-background">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Ready to Make a Difference?</h2>
          <p className="mt-4 max-w-3xl mx-auto text-muted-foreground">
            Your time, skills, and generosity can change lives. Join us in our mission to support those in need.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/get-involved">Get Involved</Link>
            </Button>
             <DonationButton size="lg" />
          </div>
        </div>
      </section>
    </div>
  );
}
