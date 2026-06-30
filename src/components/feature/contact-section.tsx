
export function ContactSection() {
  return (
    <section id="contact" className="w-full py-16 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            Contact & Links
          </h2>
          <div className="mt-8 space-y-6 text-muted-foreground md:text-lg/relaxed">
            <p>
              This portfolio is intended for academic use and professional development.
            </p>
            <div className="text-center inline-block">
              <ul className="text-left list-none space-y-1">
                <li><strong>Email:</strong> Available upon request</li>
                <li><strong>LinkedIn:</strong> Optional / to be added later</li>
                <li><strong>GitHub or Portfolio Links:</strong> Coursework-based projects only (optional)</li>
              </ul>
            </div>
            <p className="text-base pt-4">
              This section will be expanded as I gain more experience and decide when I am ready to share my work publicly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
