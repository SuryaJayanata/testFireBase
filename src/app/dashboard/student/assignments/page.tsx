import Link from 'next/link';
import { mockAssignments } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

export default function StudentAssignmentsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight mb-6">Your Assignments</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockAssignments.map((assignment) => {
          const isSubmitted = assignment.submissions.length > 0;
          return (
            <Card key={assignment.id} className="flex flex-col">
              <CardHeader>
                <CardTitle>{assignment.title}</CardTitle>
                <CardDescription>{assignment.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                 {isSubmitted ? (
                    <Badge variant="default">Graded</Badge>
                 ) : (
                    <Badge variant="outline">Not Submitted</Badge>
                 )}
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full">
                  <Link href={`/dashboard/student/assignments/${assignment.id}`}>
                    {isSubmitted ? 'View Grade' : 'Start Assignment'}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
