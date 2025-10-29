'use client';

import { useState, useTransition, useEffect } from 'react';
import { useFormState } from 'react-dom';
import { Wand2, Loader2, BrainCircuit } from 'lucide-react';

import { getStorySummary } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';

type StorySummarizerProps = {
  storyText: string;
};

const initialState = {
  summary: undefined,
  error: undefined,
};

export default function StorySummarizer({ storyText }: StorySummarizerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [state, formAction] = useFormState(getStorySummary, initialState);
  const [isPending, startTransition] = useTransition();

  const handleSummarize = () => {
    setIsOpen(true);
    const formData = new FormData();
    formData.append('storyText', storyText);
    startTransition(() => {
      formAction(formData);
    });
  };
  
  // Reset state when dialog closes
  useEffect(() => {
    if (!isOpen) {
       // A small delay to allow animation out
       setTimeout(() => {
         state.summary = undefined;
         state.error = undefined;
       }, 300);
    }
  }, [isOpen, state]);

  return (
    <>
      <Button variant="outline" className="w-full md:w-auto" onClick={handleSummarize}>
        <Wand2 className="mr-2 h-4 w-4" /> Get AI Summary
      </Button>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2"><BrainCircuit /> AI-Powered Summary</DialogTitle>
            <DialogDescription>
              Here is a concise summary of the story, highlighting key needs and potential impact.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4">
            {isPending && (
              <div className="flex items-center justify-center p-8">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <span className="ml-4 text-muted-foreground">Generating summary...</span>
              </div>
            )}
            {state.error && !isPending && (
              <Alert variant="destructive">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{state.error}</AlertDescription>
              </Alert>
            )}
            {state.summary && !isPending && (
              <div className="prose prose-sm dark:prose-invert max-w-none rounded-md border bg-muted/50 p-4">
                <p>{state.summary}</p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
