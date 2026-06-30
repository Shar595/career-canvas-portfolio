import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { projects } from '@/lib/data';
import { SynopsisGenerator } from './synopsis-generator';

export function ProjectsSection() {
  return (
    <section id="projects" className="w-full py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            Projects Portfolio
          </h2>
          <div className="mt-4 text-muted-foreground md:text-lg/relaxed space-y-4">
            <p>
              Throughout this course, I completed several academic and simulation-based projects that focused on applying electrical and electronic concepts.
            </p>
            <div>
              <p className="font-semibold">These projects included:</p>
              <ul className="mt-2 inline-block list-disc list-inside space-y-1 text-left">
                <li>Analyzing diode behavior in forward and reverse bias</li>
                <li>Observing half-wave and full-wave rectifier outputs</li>
                <li>Using transistors as switches and amplifiers</li>
                <li>Exploring operational amplifiers in inverting and non-inverting configurations</li>
              </ul>
            </div>
            <p>
              Each project emphasized understanding how components behave in a circuit rather than just solving equations. Simulations and visual tools were especially helpful in showing how small input changes affect outputs, reinforcing both theory and practical application.
            </p>
          </div>
        </div>
        <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2 lg:gap-12">
          {projects.map((project) => (
            <Card key={project.id} className="group flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-xl">
              {project.image && (
                <div className="aspect-video overflow-hidden relative">
                  <Image
                    src={project.image.imageUrl}
                    alt={project.image.description}
                    data-ai-hint={project.image.imageHint}
                    fill
                    style={{objectFit: 'cover'}}
                    className="transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              )}
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                    <div className="flex-grow">
                        <CardTitle className="text-xl font-semibold font-headline">{project.title}</CardTitle>
                        <Badge variant="secondary" className="mt-2">{project.category}</Badge>
                    </div>
                    <SynopsisGenerator 
                      projectDescription={
                        `Title: ${project.title}. ` +
                        `Category: ${project.category}. ` +
                        `Purpose: ${project.purpose}. ` + 
                        `What I worked on: ${project.whatIWorkedOn.join('. ')}. ` +
                        `Skills used: ${project.skillsUsed.join(', ')}.`
                      }
                    />
                </div>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                <div>
                  <h3 className="font-semibold">Purpose</h3>
                  <p className="text-muted-foreground text-sm">
                    {project.purpose}
                  </p>
                </div>
                <div>
                    <h3 className="font-semibold">What I worked on</h3>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground text-sm">
                        {project.whatIWorkedOn.map((item, i) => (
                            <li key={i}>{item}</li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h3 className="font-semibold">Skills Used</h3>
                    <div className="mt-2 flex flex-wrap gap-2">
                        {project.skillsUsed.map((skill) => (
                            <Badge key={skill} variant="outline">
                            {skill}
                            </Badge>
                        ))}
                    </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
