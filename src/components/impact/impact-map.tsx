'use client';

import Image from 'next/image';
import type { ImpactLocation } from '@/lib/placeholder-data';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

type ImpactMapProps = {
  locations: ImpactLocation[];
};

export default function ImpactMap({ locations }: ImpactMapProps) {
  return (
    <div className="relative w-full aspect-[2/1] overflow-hidden rounded-lg bg-blue-100">
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1000 500"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M500 0C223.86 0 0 111.93 0 250s223.86 250 500 250 500-111.93 500-250S776.14 0 500 0z"
          fill="#e0f2fe"
        />
        <path
          d="M495.2,143.9c-2.2-0.5-4.5-0.8-6.8-0.9c-8.9-0.5-17.6,1.4-25.2,5.2c-5.9,2.9-11.2,6.9-15.6,11.6l-2.4,2.6 c-1.5,1.7-2.9,3.4-4.2,5.2c-1,1.4-2,2.9-2.8,4.4c-0.8,1.4-1.5,2.9-2,4.4c-1.3,3.7-1.9,7.6-1.7,11.5c0.3,3.8,1.3,7.5,3.1,10.9 c1.7,3.4,4.1,6.5,7,9.1l2.4,2.2c2.9,2.6,6.1,4.8,9.5,6.6c3.4,1.8,7,3.1,10.7,3.9c0.7,0.1,1.4,0.2,2.1,0.3 c8.8,1.3,17.7-0.7,25.4-5.4c6-3.7,11.2-8.5,15.2-14.1l2.3-3.1c1.5-2,2.8-4.1,3.8-6.3c1.1-2.2,1.9-4.5,2.4-6.8 c0.5-2.3,0.7-4.6,0.5-7c-0.2-4-1.2-7.8-3-11.3c-1.8-3.5-4.3-6.6-7.3-9.2l-2.6-2.2C511.9,150.3,506.2,146.1,499.7,144.4 C498.2,144,496.7,143.9,495.2,143.9z M487,222.1c-1.2,0-2.3-0.5-3.1-1.3c-0.8-0.8-1.3-2-1.3-3.1c0-1.2,0.5-2.3,1.3-3.1 c0.8-0.8,2-1.3,3.1-1.3c1.2,0,2.3,0.5,3.1,1.3c0.8,0.8,1.3,2,1.3,3.1c0,1.2-0.5,2.3-1.3,3.1C489.3,221.6,488.2,222.1,487,222.1z"
          fill="#a5f3fc"
        />
        <path
          d="M867.7,163.6c-1.3-0.6-2.6-1-4-1.4c-5.4-1.4-10.9-1.4-16.2,0c-4.2,1.1-8.1,2.9-11.7,5.4l-2.4,1.7 c-1.8,1.3-3.4,2.7-4.9,4.2c-1.1,1.1-2.2,2.3-3.1,3.6c-0.9,1.3-1.7,2.6-2.3,4c-1.5,3.4-2.2,7-2,10.7c0.2,3.6,1.2,7,2.9,10.2 c1.6,3.1,3.8,5.9,6.5,8.3l2.3,2c2.7,2.4,5.7,4.3,8.9,5.7c3.2,1.4,6.5,2.3,9.9,2.7c0.6,0.1,1.3,0.1,1.9,0.1c8.3,0.2,16.5-2.2,23.4-6.8 c5.6-3.8,10.3-8.6,13.7-14.3l2-3.4c1.4-2.4,2.5-4.9,3.3-7.5c0.8-2.6,1.2-5.3,1.1-8c-0.2-3.7-1.1-7.2-2.7-10.5 c-1.7-3.2-3.9-6-6.6-8.4l-2.3-2.1C882,169.2,876.8,165.7,870.9,164.3C869.8,164,868.8,163.8,867.7,163.6z"
          fill="#a5f3fc"
        />
      </svg>
      {locations.map((location) => (
        <Popover key={location.id}>
          <PopoverTrigger asChild>
            <button
              className="absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
              style={{ top: location.position.top, left: location.position.left }}
              aria-label={`Impact location: ${location.name}`}
            >
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-accent/80 border-2 border-background"></span>
              </span>
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-80">
            <Card className="border-0 shadow-none">
              <CardHeader className="p-0">
                <div className="relative h-32 w-full">
                  <Image
                    src={location.image.imageUrl}
                    alt={location.image.description}
                    fill
                    className="object-cover rounded-t-lg"
                    data-ai-hint={location.image.imageHint}
                  />
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <h4 className="font-semibold">{location.name}</h4>
                <p className="text-sm text-muted-foreground">
                  {location.description}
                </p>
              </CardContent>
            </Card>
          </PopoverContent>
        </Popover>
      ))}
    </div>
  );
}
