'use client';

import { Heart } from 'lucide-react';
import { Button, type ButtonProps } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

function RemitlyLogo() {
  return (
    <img
      src ="./re.jpg"
         className="h-8 w-auto"
      
    />
  
    
  );
}

export default function DonationButton(props: ButtonProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          {...props}
          variant={props.variant || 'default'}
          className="bg-accent hover:bg-accent/90 text-accent-foreground"
        >
          <Heart className="mr-2 h-4 w-4" /> Donate
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-headline">
            Bank Transfer Details
          </DialogTitle>
          <DialogDescription>
            You can donate directly to the account below. Thank you for your
            generosity.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-1">
            <p className="text-sm font-medium text-muted-foreground">
              Bank Name
            </p>
            <p className="text-lg font-semibold">UNITED BANK LIMITED</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm font-medium text-muted-foreground">
              IBAN Number
            </p>
            <p className="text-lg font-semibold font-mono break-all">
              PK35UNIL0109000333550373
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-sm font-medium text-muted-foreground">
              Account Holder Name
            </p>
            <p className="text-lg font-semibold">HASSAN MUNEER</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm font-medium text-muted-foreground">
              Account Number
            </p>
            <p className="text-lg font-semibold font-mono">0845333550373</p>
          </div>
        </div>
        <div className="flex items-center justify-center gap-4 rounded-md border bg-muted/50 p-4">
          <p className="text-sm text-muted-foreground">Also available on</p>
          <img src="./re.jpg" alt="" />
        </div>
      </DialogContent>
    </Dialog>
  );
}
