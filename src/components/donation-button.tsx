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
      fill="#293b73"
    >
      <title>Remitly</title>
      <path d="M84.7,21.2H73.2v-8c0-1.8-0.8-2.6-2.5-2.6h-5.4v-7h7.8c6.6,0,10,2.8,10,9.9V21.2z M67.8,13.2h-5.4 c-1.7,0-2.5,0.8-2.5,2.6v8H48.4v7h11.5v20.7h8.7V28.2h11.4v-7H67.8V13.2z M108.6,48.9h-8.7V28.2h-13v-7h30.4v7h-8.7V48.9z M138.8,44l-3-6.2h-14.1l-3,6.2h-9.2L124.1,4.9h9.2l14.1,39.1H138.8z M125.1,11.1l-5.1,11.1h10.2L125.1,11.1z M161.4,28.2h-13v-7 h30.4v7h-8.7v20.7h-8.7V28.2z M193.3,42.7L188,31.1c-3.6,1.3-5.6,3.9-5.6,7.5c0,5.2,4.1,8.3,10.2,8.3h7v-7h-5.9 C191.9,40,192.8,39,193.3,42.7z M204.9,21.2h-7.3c-6.6,0-10.2,3-10.2,8.3c0,2.5,1,4.5,2.8,6.2l-6.3,13.2h9l6-12.8h0.2v12.8h8.7 V21.2z M214.3,48.9V21.2h-8.7v27.7H214.3z M235,28.2l-8.4,18.2L218.2,28.2h-9.2l13.2,27.3v10.3h8.7V55.5l13.2-27.3H235z M256.7,48.9V21.2h-8.7v27.7H256.7z M277.8,28.2h-13v-7h30.4v7h-8.7v20.7h-8.7V28.2z M314.9,42.7L309.6,31.1 c-3.6,1.3-5.6,3.9-5.6,7.5c0,5.2,4.1,8.3,10.2,8.3h7v-7h-5.9C313.5,40,314.4,39,314.9,42.7z M326.5,21.2h-7.3 c-6.6,0-10.2,3-10.2,8.3c0,2.5,1,4.5,2.8,6.2l-6.3,13.2h9l6-12.8h0.2v12.8h8.7V21.2z M335.9,48.9V21.2h-8.7v27.7H335.9z" />
      <path d="M49.3,55.5c-2.3-1-4.4-2.6-5.8-4.4c-2.3-3.1-4.1-6.7-4.8-10.9C38.2,38,38,35.6,38,33.1c0-4.1,0.8-7.9,2.3-11.4 c1.6-3.7,4.1-6.9,7.2-9.4c3.2-2.5,7-4.3,11.3-5.2c2.8-0.6,5.7-0.9,8.6-0.9c5.1,0,9.9,0.8,14.3,2.5c4,1.5,7.6,3.7,10.6,6.4 l-5.6,7.8c-2.3-2-5-3.5-8-4.6c-3.3-1.2-6.8-1.8-10.6-1.8c-1.9,0-3.8,0.2-5.5,0.6c-2.9,0.6-5.4,1.8-7.5,3.4 c-2.1,1.7-3.8,3.9-4.8,6.4c-1.1,2.5-1.6,5.3-1.6,8.2c0,2.5,0.4,4.9,1.1,7.2c0.8,2.3,2,4.4,3.7,6.2c1.7,1.8,3.7,3.3,6,4.4 c2.3,1,4.9,1.6,7.6,1.6c3.9,0,7.5-0.8,10.7-2.5c3.2-1.7,5.9-4.1,7.9-7.2l8.2,4.8c-3.1,4.4-7.2,7.8-12.2,9.9 C70.1,58.3,64.2,59,58,59C55.2,59,52.2,58.5,49.3,55.5z" />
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
