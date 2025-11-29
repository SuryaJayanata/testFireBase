import { notFound } from 'next/navigation';
import { mockAssignments } from '@/lib/data';
import { GradingForm } from '@/components/dashboard/grading-form';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function AssignmentPage({ params }: { params: { id: string } }) {
  const assignment = mockAssignments.find((a) => a.id === params.id);

  if (!assignment) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">{assignment.title}</h1>
        <p className="text-muted-foreground">{assignment.description}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>AI Grading Keywords</CardTitle>
          <CardDescription>
            The AI will look for these keywords and concepts in your submission.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {assignment.keywords.map((keyword) => (
              <Badge key={keyword} variant="secondary">
                {keyword}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      <GradingForm
        assignmentId={assignment.id}
        assignmentTitle={assignment.title}
        keywords={assignment.keywords}
      />
    </div>
  );
}
