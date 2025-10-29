import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import VolunteerForm from '@/components/forms/volunteer-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { HeartHandshake, BookOpen, HandCoins } from 'lucide-react';

const waysToHelp = [
    {
        icon: HandCoins,
        title: "Donate",
        description: "Your financial support provides immediate relief and funds long-term solutions like shelter, education, and healthcare."
    },
    {
        icon: HeartHandshake,
        title: "Volunteer",
        description: "Give your time to help with outreach, event organization, or administrative tasks. Every hour makes a difference."
    },
    {
        icon: BookOpen,
        title: "Share a Story",
        description: "If you have a story to tell or know someone who does, sharing it can inspire others and bring much-needed attention."
    }
]

export default function GetInvolvedPage() {
  const involvedImage = PlaceHolderImages.find(p => p.id === 'get-involved');

  return (
    <div>
      <section className="relative h-[40vh] w-full bg-primary/20">
        {involvedImage && (
          <Image
            src={involvedImage.imageUrl}
            alt={involvedImage.description}
            fill
            className="object-cover"
            data-ai-hint={involvedImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white p-4">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">
            Join Our Movement
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl">
            Be a part of the story. Your contribution, big or small, creates lasting change.
          </p>
        </div>
      </section>

      <section className="container py-12 md:py-16">
        <div className="text-center">
          <h2 className="text-3xl font-bold font-headline">How You Can Help</h2>
          <p className="mt-4 max-w-3xl mx-auto text-muted-foreground">
            There are many ways to support our mission. Find the one that's right for you.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {waysToHelp.map((item, index) => (
                <Card key={index} className="text-center">
                    <CardHeader>
                        <div className="mx-auto bg-primary/20 p-4 rounded-full w-fit">
                           <item.icon className="h-8 w-8 text-primary" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <CardTitle>{item.title}</CardTitle>
                        <CardDescription className="mt-2">{item.description}</CardDescription>
                    </CardContent>
                </Card>
            ))}
        </div>
      </section>

      <section className="py-12 md:py-16 bg-card">
        <div className="container grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold font-headline">Volunteer With Us</h2>
            <p className="mt-4 text-muted-foreground">
              Interested in giving your time? Fill out the form below, and our team will get in touch with you about volunteer opportunities.
            </p>
          </div>
          <Card>
            <CardContent className="p-6">
                <VolunteerForm />
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
