import Link from "next/link";
import Logo from "@/components/logo";
import { Github, Twitter } from "lucide-react";

const navLinks = [
  { href: "/components", label: "Components" },
  { href: "/showcase", label: "Showcase" },
  { href: "/guides", label: "Guides" },
  { href: "/reviews", label: "Reviews" },
];

export default function Footer() {
  return (
    <footer className="w-full border-t bg-card">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="flex flex-col items-start gap-4">
            <Link href="/" className="flex items-center space-x-2">
              <Logo className="h-6 w-6 text-primary" />
              <span className="font-bold sm:inline-block font-headline text-lg">
                DesignHub
              </span>
            </Link>
            <p className="text-muted-foreground text-sm">
              The open-source design system for modern web applications.
            </p>
            <div className="flex gap-2">
              <Link href="#">
                <Github className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
              </Link>
              <Link href="#">
                <Twitter className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 md:col-span-2 md:grid-cols-3">
            <div>
              <h4 className="font-headline font-semibold mb-3">Explore</h4>
              <ul className="space-y-2">
                {navLinks.map(({ href, label }) => (
                  <li key={label}>
                    <Link href={href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-headline font-semibold mb-3">Resources</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Documentation</Link></li>
                <li><Link href="/ai-stylist" className="text-sm text-muted-foreground hover:text-primary transition-colors">AI Stylist</Link></li>
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Contributing</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-headline font-semibold mb-3">Legal</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p className="mb-3">&copy; {new Date().getFullYear()} DesignHub. All rights reserved.</p>
          <a
            href="https://github.com/Mr-Moosa-official"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-muted-foreground/20 bg-muted/5 px-3 py-2 text-xs text-muted-foreground shadow-sm transition-colors hover:border-primary hover:text-primary"
          >
            <img src="/made-by-mr-moosa.svg" alt="Made by Mr. Moosa" className="h-6 w-6 rounded-full bg-black" />
            <span>made by Mr. Moosa</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
