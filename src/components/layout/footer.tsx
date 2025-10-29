import Link from 'next/link';
import { Twitter, Facebook, Instagram } from 'lucide-react';
import Logo from './logo';
import { Button } from '@/components/ui/button';

export default function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container py-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <Logo />
            <p className="text-sm text-muted-foreground">
              Changing lives, one story at a time.
            </p>
          </div>
          <div>
            <h3 className="font-semibold">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/stories" className="text-sm text-muted-foreground hover:text-foreground">Stories</Link></li>
              <li><Link href="/impact" className="text-sm text-muted-foreground hover:text-foreground">Our Impact</Link></li>
              <li><Link href="/get-involved" className="text-sm text-muted-foreground hover:text-foreground">Get Involved</Link></li>
              <li><Link href="/login" className="text-sm text-muted-foreground hover:text-foreground">Login</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold">Legal</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Privacy Policy</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Terms of Service</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold">Follow Us</h3>
            <div className="mt-4 flex space-x-2">
              <Button variant="ghost" size="icon" asChild>
                <a href="#" aria-label="Twitter"><Twitter className="h-5 w-5" /></a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="#" aria-label="Facebook"><Facebook className="h-5 w-5" /></a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="#" aria-label="Instagram"><Instagram className="h-5 w-5" /></a>
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-4 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Opportunity To Write. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
