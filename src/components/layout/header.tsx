'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import Logo from '@/components/layout/logo';
import { NavMenu } from '@/components/layout/nav-menu';
import DonationButton from '@/components/donation-button';

const navItems = [
  { href: '/stories', label: 'Stories' },
  { href: '/impact', label: 'Our Impact' },
  { href: '/get-involved', label: 'Get Involved' },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Logo />
        </div>
        
        <div className="flex items-center md:hidden">
          <NavMenu />
        </div>

        <div className="flex flex-1 items-center justify-between gap-2 md:justify-center">
          <nav className="hidden items-center gap-6 text-sm md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'transition-colors hover:text-foreground/80',
                  pathname === item.href ? 'text-foreground' : 'text-foreground/60'
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-1 items-center justify-end gap-2">
          <div className="hidden md:flex md:gap-2">
            <Button asChild variant="ghost">
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/signup">Sign Up</Link>
            </Button>
            <DonationButton />
          </div>
          <div className="md:hidden">
             <DonationButton size="sm" />
          </div>
        </div>
      </div>
    </header>
  );
}
