import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { workExperience, workExperienceSummary, professionalSkills, honors } from '@/lib/data';
import { Briefcase, Award, Trophy } from 'lucide-react';

export function ExperienceSection() {
  return (
    <section id="experience" className="w-full py-16 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            Work Experience &amp; Learning Simulations
          </h2>
          <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
            {workExperienceSummary}
          </p>
        </div>
        <div className="mx-auto grid max-w-4xl gap-8">
          {workExperience.map((exp, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                    <div>
                        <CardTitle className="flex items-center gap-2 font-headline text-xl">
                            <Briefcase className="h-5 w-5 text-primary" />
                            {exp.title} – {exp.company}
                        </CardTitle>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2 sm:mt-0">{exp.date}</p>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    {exp.description.map((item, i) => (
                        <li key={i}>{item}</li>
                    ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mx-auto mt-16 max-w-4xl space-y-8">
            <div className="text-center">
                <h3 className="text-2xl font-bold tracking-tighter sm:text-3xl font-headline">
                    Professional Certifications &amp; Skill Development
                </h3>
                <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground">
                    Alongside these simulations, I have completed additional certifications and skill-building programs that support my professional growth, including:
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-headline text-xl">
                        <Award className="h-5 w-5 text-primary" />
                        Professional Skills
                    </CardTitle>
                </CardHeader>
                <CardContent>
                     <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                        {professionalSkills.map((skill, index) => (
                            <li key={index}>{skill}</li>
                        ))}
                    </ul>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-headline text-xl">
                        <Trophy className="h-5 w-5 text-primary" />
                        Honors
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                        {honors.map((honor, index) => (
                            <li key={index}>{honor}</li>
                        ))}
                    </ul>
                    <p className="mt-4 text-muted-foreground">
                        I am also a member of The National Society of Leadership and Success and have earned placement on the Dean’s List, reflecting my commitment to academic and professional development.
                    </p>
                </CardContent>
            </Card>
        </div>
      </div>
    </section>
  );
}
