import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Samarth Gupta" },
      { name: "description", content: "Minimal text-only portfolio of Samarth Gupta." },
      { property: "og:title", content: "Samarth Gupta" },
      { property: "og:description", content: "Minimal text-only portfolio of Samarth Gupta." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const links = [
  { label: "github", href: "https://github.com/samxyz-a" },
];

function Index() {
  return (
    <div className="min-h-screen bg-background px-6 py-16 font-mono text-foreground selection:bg-foreground selection:text-background">
      <main className="mx-auto max-w-xl space-y-16">
        {/* Header */}
        <header className="space-y-4">
          <h1 className="text-2xl font-normal tracking-wide">Samarth Gupta</h1>
          <nav className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </header>

        {/* About */}
        <section id="about" className="space-y-4 scroll-mt-16">
          <p className="text-sm leading-7 text-muted-foreground">
            I am a developer who builds simple, useful software. I care about
            clarity, performance, and code that is easy to maintain.
          </p>
          <p className="text-sm leading-7 text-muted-foreground">
            i mainly code in c :)
          </p>
        </section>

        {/* Interests */}
        <section id="interests" className="space-y-4 scroll-mt-16">
          <h2 className="text-sm text-foreground">what currently interests me</h2>
          <p className="text-sm leading-7 text-muted-foreground">finance with AI</p>
        </section>

        {/* Contact */}
        <section className="space-y-4">
          <h2 className="text-sm text-foreground">contact</h2>
          <p className="text-sm text-muted-foreground">
            Open to work and collaborations. Reach me at{" "}
            <a href="mailto:samarthfr321@gmail.com" className="text-foreground hover:underline">
              samarthfr321@gmail.com
            </a>
            .
          </p>
        </section>

        {/* Footer */}
        <footer className="pt-8 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Samarth Gupta
        </footer>
      </main>
    </div>
  );
}
