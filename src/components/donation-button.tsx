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
    <svg
      role="img"
      viewBox="0 0 250 60"
      xmlns="http://www.w3.org/2000/svg"
      className="h-8 w-auto"
      fill="currentColor"
    >
      <title>Remitly</title>
      <path d="M22.82 23.952h-9.97v18.78h-7.05v-18.78h-5.8v-6.3h5.8v-7.17c0-4.95 2.46-8.25 8.13-8.25h6.3v6.57h-4.32c-1.5 0-1.8.54-1.8 1.83v7.02h6.15l-.48 6.3zM45.13 23.952h-7.05v25.08h-7.05v-25.08h-7.05v-6.3h21.15v6.3zM69.52 48.492l-2.43-5.07h-11.49l-2.43 5.07h-7.5l11.43-24.9h7.47l11.43 24.9h-7.48zm-9.06-11.46l-4.14-9-4.14 9h8.28zM89.35 23.952h-7.05v25.08h-7.05v-25.08h-7.05v-6.3h21.15v6.3zM113.71 42.732h-11.46v6.3h-7.05v-25.08h15.9c4.95 0 8.31 2.82 8.31 7.23 0 3-1.68 5.46-4.59 6.54l5.16 11.31h-7.32l-4.95-10.98zm-4.41-6.72h3.9c1.62 0 2.61-.93 2.61-2.4 0-1.53-.99-2.4-2.61-2.4h-3.9v4.8zM128.53 49.032v-25.08h-7.05v25.08h7.05zM151.72 23.952l-6.84 14.85-6.81-14.85h-7.53l10.74 22.23v9.15h7.05v-9.15l10.74-22.23h-7.35zM169.93 49.032v-25.08h-7.05v25.08h7.05zM181.72 49.032v-25.08h-7.05v25.08h7.05zM203.47 23.952h-7.05v25.08h-7.05v-25.08h-7.05v-6.3h21.15v6.3zM228.31 42.732h-11.46v6.3h-7.05v-25.08h15.9c4.95 0 8.31 2.82 8.31 7.23 0 3-1.68 5.46-4.59 6.54l5.16 11.31h-7.32l-4.95-10.98zm-4.41-6.72h3.9c1.62 0 2.61-.93 2.61-2.4 0-1.53-.99-2.4-2.61-2.4h-3.9v4.8zM238.21 49.032v-25.08h-7.05v25.08h7.05z"></path>
    </svg>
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
          <RemitlyLogo />
        </div>
      </DialogContent>
    </Dialog>
  );
}
