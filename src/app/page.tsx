import { SiteHeader } from '@/components/feature/site-header';
import { HeroSection } from '@/components/feature/hero-section';
import { EducationSection } from '@/components/feature/education-section';
import { SkillsSection } from '@/components/feature/skills-section';
import { ProjectsSection } from '@/components/feature/projects-section';
import { ContactSection } from '@/components/feature/contact-section';
import { SiteFooter } from '@/components/feature/site-footer';
import { ExperienceSection } from '@/components/feature/experience-section';
import { ReflectionSection } from '@/components/feature/reflection-section';

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <ExperienceSection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection />
        <ReflectionSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
