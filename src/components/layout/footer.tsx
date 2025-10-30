import Link from 'next/link';
import { Twitter, Facebook, Instagram } from 'lucide-react';
import Logo from './logo';
import { Button } from '@/components/ui/button';

export default function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container py-8">
                <div className="mt-8 border-t pt-4 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Opportunity To Write. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
