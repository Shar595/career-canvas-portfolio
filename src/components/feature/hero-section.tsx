import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { professionalInfo } from '@/lib/data';
import { FileText } from 'lucide-react';
import Link from 'next/link';

export function HeroSection() {
  const { name, title, bio, avatar } = professionalInfo;

  return (
    <section id="about" className="w-full py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            {avatar && (
              <div className="relative mb-4 h-48 w-48 lg:h-56 lg:w-56 overflow-hidden rounded-full shadow-lg">
                <Image
                  src={avatar.imageUrl}
                  alt={avatar.description}
                  data-ai-hint={avatar.imageHint}
                  fill
                  style={{objectFit: 'cover'}}
                  className="transition-transform duration-300 hover:scale-105"
                />
              </div>
            )}
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl xl:text-5xl/none font-headline">
                {name}
              </h1>
              <p className="text-lg font-medium text-primary">{title}</p>
            </div>
            
            <Button asChild className="mt-6 w-full sm:w-auto">
              <Link href="#" aria-label="Download Resume">
                <FileText className="mr-2 h-4 w-4" />
                Download Resume
              </Link>
            </Button>
          </div>
          <div className="space-y-6 text-lg text-foreground/80 lg:col-span-2">
            {bio.map((paragraph, index) => (
              <p key={index} className="leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
