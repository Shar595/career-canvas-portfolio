import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { education, educationDetails } from '@/lib/data';
import { GraduationCap } from 'lucide-react';

export function EducationSection() {
  return (
    <section id="education" className="w-full py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            Education
          </h2>
          <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
            My academic journey and qualifications.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-2">
          {education.map((edu, index) => (
            <Card key={index} className="flex flex-col">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <GraduationCap className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-bold font-headline">
                      {edu.institution}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">{edu.date}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="font-medium">{edu.degree}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mx-auto mt-12 max-w-4xl rounded-lg border bg-card p-6">
          <h3 className="text-lg font-semibold font-headline">
            Focus & Relevant Coursework
          </h3>
          <p className="mt-2 text-muted-foreground">
            {educationDetails.summary}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {educationDetails.relevantCoursework.map((course) => (
              <Badge key={course} variant="secondary">
                {course}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
