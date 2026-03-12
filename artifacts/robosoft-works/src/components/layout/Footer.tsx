import { Link } from "wouter";
import { Twitter, Linkedin, Github, ArrowRight } from "lucide-react";
import logo from "@/assets/logo.png";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center group mb-6">
              <img
                src={logo}
                alt="RoboSoft Works"
                className="h-20 w-auto object-contain drop-shadow-[0_0_12px_rgba(119,21,122,0.6)] group-hover:scale-105 transition-transform duration-300 brightness-125"
              />
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Empowering businesses through cutting-edge software solutions, AI integrations, and digital transformation strategies.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-all">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-6">Services</h4>
            <ul className="space-y-4">
              <li><Link href="/services" className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center gap-2 group"><ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all"/> Custom Software</Link></li>
              <li><Link href="/services" className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center gap-2 group"><ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all"/> Web Applications</Link></li>
              <li><Link href="/services" className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center gap-2 group"><ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all"/> Mobile Development</Link></li>
              <li><Link href="/services" className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center gap-2 group"><ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all"/> AI Integration</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-6">Company</h4>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-muted-foreground hover:text-primary transition-colors text-sm">About Us</Link></li>
              <li><Link href="/portfolio" className="text-muted-foreground hover:text-primary transition-colors text-sm">Our Work</Link></li>
              <li><Link href="/process" className="text-muted-foreground hover:text-primary transition-colors text-sm">How We Work</Link></li>
              <li><Link href="/blog" className="text-muted-foreground hover:text-primary transition-colors text-sm">Insights</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li>
                <a href="mailto:robosoftworks.iot@gmail.com" className="hover:text-primary transition-colors">
                  robosoftworks.iot@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+923390001381" className="hover:text-primary transition-colors">
                  +92 339 000 1381
                </a>
              </li>
              <li>Office No. 04, Galaxy Arcade,<br/>G-11 Markaz, Islamabad, Pakistan</li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} RoboSoft Works. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
