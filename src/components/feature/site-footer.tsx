import { professionalInfo } from "@/lib/data";

export function SiteFooter() {
  const { name } = professionalInfo;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t bg-card">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row md:px-6">
        <div className="text-center text-sm text-muted-foreground sm:text-left">
          &copy; {currentYear} {name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
