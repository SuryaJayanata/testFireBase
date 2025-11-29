'use client';

import { useEffect } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { UploadCloud, BookCheck, AlertCircle, Copy, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { summarizeAction, type SummarizeState } from '@/app/actions';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';


function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Summarizing...
        </>
      ) : (
        'Generate Summary'
      )}
    </Button>
  );
}

export function SummarizerForm() {
  const initialState: SummarizeState = {};
  const [state, formAction] = useFormState(summarizeAction, initialState);
  const { toast } = useToast();

  const handleCopyToClipboard = () => {
    if (state.summary) {
      navigator.clipboard.writeText(state.summary);
      toast({
        title: 'Copied to Clipboard',
        description: 'The summary has been copied to your clipboard.',
      });
    }
  };

  useEffect(() => {
    if (state.error) {
        toast({
            variant: "destructive",
            title: "Summarization Failed",
            description: state.error,
        })
    }
  }, [state.error, toast])


  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Upload Module</CardTitle>
          <CardDescription>
            Upload a PDF file to generate an AI-powered summary.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-4">
            <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="file-upload">PDF Module</Label>
              <div className="flex items-center gap-2">
                <UploadCloud className="h-6 w-6 text-muted-foreground" />
                <Input id="file-upload" name="file" type="file" accept="application/pdf" required />
              </div>
            </div>
            <SubmitButton />
          </form>
        </CardContent>
      </Card>

      <Card className="flex flex-col">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className='flex items-center gap-2'>
              <BookCheck className="h-6 w-6" />
              <CardTitle>AI Generated Summary</CardTitle>
            </div>
            {state.summary && (
                 <Button variant="ghost" size="icon" onClick={handleCopyToClipboard}>
                    <Copy className="h-4 w-4" />
                    <span className="sr-only">Copy summary</span>
                </Button>
            )}
          </div>
          <CardDescription>
            The summary will appear here once generated.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
            {state.summary ? (
                 <Textarea
                    readOnly
                    value={state.summary}
                    className="h-full w-full resize-none bg-secondary"
                    rows={15}
                />
            ) : (
                 <div className="flex h-full items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/20 bg-muted/20">
                    <p className="text-muted-foreground">Waiting for file upload...</p>
                </div>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
