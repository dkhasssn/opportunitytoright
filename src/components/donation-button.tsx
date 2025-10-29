import { Heart } from 'lucide-react';
import { Button, type ButtonProps } from '@/components/ui/button';

export default function DonationButton(props: ButtonProps) {
  return (
    <Button {...props} variant={props.variant || 'default'} className="bg-accent hover:bg-accent/90 text-accent-foreground">
      <Heart className="mr-2 h-4 w-4" /> Donate
    </Button>
  );
}
