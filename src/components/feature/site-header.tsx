import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Code2 } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 max-w-screen-2xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center space-x-2">
          <Code2 className="h-6 w-6 text-primary" />
          <span className="font-bold sm:inline-block">
            Sharon Nancoo
          </span>
        </Link>
        <nav className="flex items-center space-x-2 md:space-x-4">
          <Link href="#about" passHref>
            <Button variant="link">About</Button>
          </Link>
          <Link href="#experience" passHref>
            <Button variant="link">Experience</Button>
          </Link>
          <Link href="#education" passHref>
            <Button variant="link">Education</Button>
          </Link>
          <Link href="#skills" passHref>
            <Button variant="link">Skills</Button>
          </Link>
          <Link href="#projects" passHref>
            <Button variant="link">Projects</Button>
          </Link>
          <Link href="#reflection" passHref>
            <Button variant="link">Reflection</Button>
          </Link>
          <Link href="#contact" passHref>
            <Button>Contact</Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
