'use client';

import { useEffect, useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { UploadCloud, FileCheck2, AlertCircle, Loader2, Star, MessageSquareQuote, ShieldQuestion } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { gradeAction, type GradeState } from '@/app/actions';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Grading...
        </>
      ) : (
        'Submit for Auto-Grading'
      )}
    </Button>
  );
}

interface GradingFormProps {
    assignmentId: string;
    assignmentTitle: string;
    keywords: string[];
}

export function GradingForm({ assignmentId, assignmentTitle, keywords }: GradingFormProps) {
  const initialState: GradeState = {};
  const [state, formAction] = useFormState(gradeAction, initialState);
  const { toast } = useToast();
  const [isAppealSubmitted, setAppealSubmitted] = useState(false);

  useEffect(() => {
    if (state.error) {
        toast({
            variant: "destructive",
            title: "Grading Failed",
            description: state.error,
        });
    }
  }, [state.error, toast]);

  const handleAppealSubmit = () => {
    setAppealSubmitted(true);
    toast({
        title: 'Appeal Submitted',
        description: 'Your appeal has been sent to the teacher for review.',
    });
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Submit Your Assignment</CardTitle>
          <CardDescription>Upload your assignment file (PDF only) to be graded by our AI.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-4">
            <input type="hidden" name="keywords" value={keywords.join(',')} />
            <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="file-upload">Your Answer (PDF)</Label>
              <div className="flex items-center gap-2">
                <UploadCloud className="h-6 w-6 text-muted-foreground" />
                <Input id="file-upload" name="file" type="file" accept="application/pdf" required />
              </div>
            </div>
            <SubmitButton />
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <FileCheck2 className="h-6 w-6" />
            <CardTitle>AI Grade & Feedback</CardTitle>
          </div>
          <CardDescription>Your score and the AI's reasoning will appear here.</CardDescription>
        </CardHeader>
        <CardContent>
          {!state.score && !state.reasoning ? (
            <div className="flex h-full min-h-[200px] items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/20 bg-muted/20">
              <p className="text-muted-foreground">Waiting for submission...</p>
            </div>
          ) : (
            <div className="space-y-6">
                <div className='flex items-start justify-between'>
                    <div>
                        <div className="flex items-center gap-2">
                            <Star className="h-5 w-5 text-yellow-400" />
                            <h3 className="font-semibold">Score</h3>
                        </div>
                        <p className="text-4xl font-bold text-primary">{state.score ?? 'N/A'}<span className='text-xl text-muted-foreground'>/100</span></p>
                    </div>
                     <Dialog>
                        <DialogTrigger asChild>
                            <Button variant="secondary" size="sm" disabled={isAppealSubmitted}>
                                <ShieldQuestion className="mr-2 h-4 w-4" />{isAppealSubmitted ? 'Appeal Submitted' : 'Appeal Grade'}
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                            <DialogTitle>Submit Grade Appeal</DialogTitle>
                            <DialogDescription>
                                If you believe your grade is incorrect, please explain why. Your teacher will manually review your submission and the AI's feedback.
                            </DialogDescription>
                            </DialogHeader>
                            <Textarea placeholder="Explain your reasoning here..." rows={5}/>
                            <DialogFooter>
                                <Button onClick={handleAppealSubmit}>Submit Appeal</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>
              
              <div>
                <div className="flex items-center gap-2 mb-2">
                    <MessageSquareQuote className="h-5 w-5 text-accent" />
                    <h3 className="font-semibold">AI Reasoning</h3>
                </div>
                <div className="prose prose-sm max-w-none rounded-md border bg-secondary p-4 text-sm text-secondary-foreground">
                    <p>{state.reasoning ?? 'No reasoning provided.'}</p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
