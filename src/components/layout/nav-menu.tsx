'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, HeartHandshake, PenSquare, BarChart2, Users } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import Logo from '@/components/layout/logo';
import DonationButton from '@/components/donation-button';

const navItems = [
  { href: '/stories', label: 'Stories', icon: PenSquare },
  { href: '/impact', label: 'Our Impact', icon: BarChart2 },
  { href: '/get-involved', label: 'Get Involved', icon: HeartHandshake },
];

export function NavMenu() {
  const [isOpen, setIsOpen] = React.useState(false);
  const pathname = usePathname();

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="md:hidden">
          <Menu className="h-4 w-4" />
          <span className="sr-only">Open menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[300px]">
        <div className="p-4">
          <Logo />
        </div>
        <div className="flex flex-col gap-2 p-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={cn(
                'flex items-center gap-3 rounded-md p-3 text-lg font-medium transition-colors',
                pathname === item.href
                  ? 'bg-primary/20 text-primary-foreground'
                  : 'text-muted-foreground hover:bg-muted'
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </Link>
          ))}
          <div className="mt-4 flex flex-col gap-2">
            <Button asChild variant="outline">
              <Link href="/login" onClick={() => setIsOpen(false)}>Login</Link>
            </Button>
            <Button asChild>
              <Link href="/signup" onClick={() => setIsOpen(false)}>Sign Up</Link>
            </Button>
            <DonationButton />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
